// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.29;

import { Test } from "forge-std/Test.sol";
import { IReactive } from "@reactive/src/interfaces/IReactive.sol";
import { IPayable } from "@reactive/src/interfaces/IPayable.sol";
import { RazryvPool } from "../src/RazryvPool.sol";
import { ReactiveGuard } from "../src/ReactiveGuard.sol";
import { CallbackRebalance } from "../src/CallbackRebalance.sol";

/// @notice Minimal stand-in for the Reactive system contract, so that
///         `subscribe()` and `requestCallbackV_1_0()` calls succeed in a local
///         EVM. We etch this at the canonical system address (0x8888...8888).
contract MockSystem {
    fallback() external payable {}
}

contract RazryvTest is Test {
    address internal constant SYSTEM =
        0x8888888888888888888888888888888888888888;
    uint256 internal constant SYNC_TOPIC_0 =
        uint256(keccak256("Sync(uint112,uint112)"));
    uint256 internal constant BASE_CHAIN_ID = 84532;
    uint256 internal constant UNI_CHAIN_ID = 1301;

    event GapCrossed(uint256 priceBase, uint256 priceUni, uint256 gapBps);
    event CallbackRequested(uint256 chainId, address recipient);

    RazryvPool internal poolBase;
    RazryvPool internal poolUni;
    ReactiveGuard internal guard;
    CallbackRebalance internal cb;

    function setUp() public {
        // Etch the mock system contract at the canonical address.
        vm.etch(SYSTEM, address(new MockSystem()).code);

        poolBase = new RazryvPool(1000e18, 100_000e18); // 100 USDC / ETH
        poolUni = new RazryvPool(1000e18, 102_000e18); // 102 USDC / ETH (2% gap)
        guard = new ReactiveGuard(
            BASE_CHAIN_ID,
            UNI_CHAIN_ID,
            address(poolBase),
            address(poolUni),
            150 // 1.50%
        );
        cb = new CallbackRebalance(
            IPayable(payable(address(0x1234))),
            address(guard)
        );
        guard.setCallback(address(cb));
    }

    function _react(
        uint256 chainId,
        address pool,
        uint112 r0,
        uint112 r1
    ) internal {
        vm.prank(SYSTEM);
        guard.react(_log(chainId, pool, r0, r1));
    }

    function _log(
        uint256 chainId,
        address pool,
        uint112 r0,
        uint112 r1
    ) internal pure returns (IReactive.LogRecord memory) {
        return
            IReactive.LogRecord({
                chainId: chainId,
                contractAddress: pool,
                topic0: SYNC_TOPIC_0,
                topic1: 0,
                topic2: 0,
                topic3: 0,
                data: abi.encode(r0, r1),
                blockNumber: 1,
                opCode: 1,
                blockHash: 0,
                txHash: 0,
                logIndex: 0
            });
    }

    function test_DerivesPrice() public {
        _react(BASE_CHAIN_ID, address(poolBase), 1000e18, 100_000e18);
        assertEq(guard.priceBase(), 100e18, "base price");

        _react(UNI_CHAIN_ID, address(poolUni), 1000e18, 102_000e18);
        assertEq(guard.priceUni(), 102e18, "uni price");
    }

    function test_TriggersWhenGapExceedsThreshold() public {
        _react(BASE_CHAIN_ID, address(poolBase), 1000e18, 100_000e18);

        vm.expectEmit(false, false, false, true);
        emit GapCrossed(100e18, 102e18, 200);
        vm.expectEmit(false, false, false, true);
        emit CallbackRequested(UNI_CHAIN_ID, address(cb));

        _react(UNI_CHAIN_ID, address(poolUni), 1000e18, 102_000e18);
    }

    function test_NoTriggerWhenGapBelowThreshold() public {
        // Unichain at 101 USDC / ETH -> 1% gap, below 1.5% threshold.
        RazryvPool uniClose = new RazryvPool(1000e18, 101_000e18);
        // Note: callback left unset. If the guard tried to trigger it would
        // revert with "callback unset", so a clean call proves no trigger.
        ReactiveGuard g2 = new ReactiveGuard(
            BASE_CHAIN_ID,
            UNI_CHAIN_ID,
            address(poolBase),
            address(uniClose),
            150
        );

        vm.prank(SYSTEM);
        g2.react(_log(BASE_CHAIN_ID, address(poolBase), 1000e18, 100_000e18));
        vm.prank(SYSTEM);
        g2.react(_log(UNI_CHAIN_ID, address(uniClose), 1000e18, 101_000e18));

        assertEq(g2.priceBase(), 100e18);
        assertEq(g2.priceUni(), 101e18);
    }

    function test_RevertsWhenNotSystem() public {
        IReactive.LogRecord memory log = _log(
            BASE_CHAIN_ID,
            address(poolBase),
            1000e18,
            100_000e18
        );
        vm.expectRevert();
        guard.react(log);
    }
}
