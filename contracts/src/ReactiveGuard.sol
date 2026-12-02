// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.29;

import { ISystemContract } from "@reactive/src/interfaces/ISystemContract.sol";
import { IReactive } from "@reactive/src/interfaces/IReactive.sol";
import { AbstractReactive } from "@reactive/src/base/AbstractReactive.sol";

/// @title Razryv guard.
/// @notice Watches `Sync` on two pools (Base + Unichain), keeps the last known
///         ETH price on each chain, and when the cross-chain gap crosses the
///         threshold, requests a rebalance callback on Unichain Sepolia.
contract ReactiveGuard is AbstractReactive {
    uint256 private immutable _baseChainId;
    uint256 private immutable _uniChainId;
    address private immutable _poolBase;
    address private immutable _poolUni;

    address public owner;
    address public callback; // destination CallbackRebalance on Unichain
    uint256 public thresholdBps; // e.g. 150 = 1.50%
    bool public paused;

    uint256 public priceBase; // last ETH price on Base, scaled 1e18
    uint256 public priceUni; // last ETH price on Unichain, scaled 1e18

    uint256 private constant SYNC_TOPIC_0 =
        uint256(keccak256("Sync(uint112,uint112)"));

    event GapCrossed(uint256 priceBase, uint256 priceUni, uint256 gapBps);
    event CallbackRequested(uint256 chainId, address recipient);

    constructor(
        uint256 baseChainId_,
        uint256 uniChainId_,
        address poolBase_,
        address poolUni_,
        uint256 thresholdBps_
    ) payable {
        owner = msg.sender;
        _baseChainId = baseChainId_;
        _uniChainId = uniChainId_;
        _poolBase = poolBase_;
        _poolUni = poolUni_;
        thresholdBps = thresholdBps_;

        SYSTEM.subscribe(
            baseChainId_,
            poolBase_,
            SYNC_TOPIC_0,
            REACTIVE_IGNORE,
            REACTIVE_IGNORE,
            REACTIVE_IGNORE
        );
        SYSTEM.subscribe(
            uniChainId_,
            poolUni_,
            SYNC_TOPIC_0,
            REACTIVE_IGNORE,
            REACTIVE_IGNORE,
            REACTIVE_IGNORE
        );
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "not owner");
        _;
    }

    function setCallback(address callback_) external onlyOwner {
        callback = callback_;
    }

    function setThreshold(uint256 bps_) external onlyOwner {
        thresholdBps = bps_;
    }

    function setPaused(bool paused_) external onlyOwner {
        paused = paused_;
    }

    /// @notice Settle outstanding debt from this contract's own balance.
    function coverDebt() external {
        _coverDebt();
    }

    /// @inheritdoc IReactive
    function react(LogRecord calldata log_) external onlySystem {
        if (paused || log_.topic0 != SYNC_TOPIC_0) return;

        (uint112 r0, uint112 r1) = abi.decode(log_.data, (uint112, uint112));
        if (r0 == 0) return;
        uint256 price = (uint256(r1) * 1e18) / uint256(r0);

        if (log_.chainId == _baseChainId && log_.contractAddress == _poolBase) {
            priceBase = price;
        } else if (
            log_.chainId == _uniChainId && log_.contractAddress == _poolUni
        ) {
            priceUni = price;
        } else {
            return;
        }

        if (priceBase == 0 || priceUni == 0) return;

        uint256 gapBps = _gapBps(priceBase, priceUni);
        if (gapBps >= thresholdBps) {
            emit GapCrossed(priceBase, priceUni, gapBps);
            _requestRebalance();
        }
    }

    /// @notice Gap between two prices in basis points, relative to `a`.
    function _gapBps(uint256 a, uint256 b) internal pure returns (uint256) {
        uint256 diff = a > b ? a - b : b - a;
        return (diff * 10000) / a;
    }

    function _requestRebalance() internal {
        require(callback != address(0), "callback unset");
        bytes memory payload = abi.encodeWithSignature(
            "rebalance(address,uint256,uint256)",
            address(0),
            priceBase,
            priceUni
        );
        SYSTEM.requestCallbackV_1_0(
            ISystemContract.CallbackConfiguration_V_1_0({
                chainId: _uniChainId,
                recipient: callback,
                gasLimit: 1000000,
                payload: payload
            })
        );
        emit CallbackRequested(_uniChainId, callback);
    }
}
