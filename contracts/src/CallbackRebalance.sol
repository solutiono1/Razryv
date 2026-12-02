// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.29;

import { IPayable } from "@reactive/src/interfaces/IPayable.sol";
import { AbstractCallback } from "@reactive/src/base/AbstractCallback.sol";

/// @title Razryv destination.
/// @notice Receives the rebalance callback on Unichain Sepolia and records the
///         protected rebalance. In production this would execute a swap on the
///         destination pool; for the demo it emits `Rebalanced` so the full loop
///         is measurable on-chain.
contract CallbackRebalance is AbstractCallback {
    event Rebalanced(
        address indexed reactive,
        uint256 priceBase,
        uint256 priceUni,
        uint256 timestamp
    );

    constructor(IPayable callbackProxy_, address callbackSender_) payable
        AbstractCallback(callbackProxy_, callbackSender_)
    {}

    function rebalance(
        address reactive_,
        uint256 priceBase_,
        uint256 priceUni_
    ) external onlyServiceProvider onlyCallbackSender(reactive_) {
        emit Rebalanced(reactive_, priceBase_, priceUni_, block.timestamp);
    }

    /// @notice Settle outstanding debt from this contract's own balance.
    function coverDebt() external {
        _coverDebt();
    }
}
