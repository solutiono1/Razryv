// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.29;

/// @title RazryvPool: a minimal constant-product AMM used as the origin price source.
/// @notice Emits `Sync` on every reserve change. The reactive guard watches this
///         event on both Base Sepolia and Unichain Sepolia to derive price.
///         This is a real deployed contract with real state and real events; the
///         constant-product math is simplified from a full DEX to keep the demo
///         deterministic (we control reserves).
contract RazryvPool {
    uint112 public reserve0; // ETH
    uint112 public reserve1; // USDC

    event Sync(uint112 reserve0, uint112 reserve1);
    event Swap(
        address indexed swapper,
        uint256 amount0In,
        uint256 amount1In,
        uint256 amount0Out,
        uint256 amount1Out
    );

    constructor(uint112 reserve0_, uint112 reserve1_) {
        require(reserve0_ > 0 && reserve1_ > 0, "zero reserve");
        reserve0 = reserve0_;
        reserve1 = reserve1_;
        emit Sync(reserve0_, reserve1_);
    }

    /// @notice Swap out amounts while maintaining the constant-product invariant.
    function swap(uint256 amount0Out, uint256 amount1Out)
        external
        returns (uint256, uint256)
    {
        require(amount0Out > 0 || amount1Out > 0, "no-op");
        uint256 b0 = reserve0 - amount0Out;
        uint256 b1 = reserve1 - amount1Out;
        require(b0 * b1 >= uint256(reserve0) * reserve1, "K");
        reserve0 = uint112(b0);
        reserve1 = uint112(b1);
        emit Swap(msg.sender, 0, 0, amount0Out, amount1Out);
        emit Sync(reserve0, reserve1);
        return (amount0Out, amount1Out);
    }

    /// @notice Directly set reserves (demo helper) and emit Sync.
    function setReserves(uint112 reserve0_, uint112 reserve1_) external {
        require(reserve0_ > 0 && reserve1_ > 0, "zero reserve");
        reserve0 = reserve0_;
        reserve1 = reserve1_;
        emit Sync(reserve0_, reserve1_);
    }

    /// @notice ETH price in USDC, scaled to 1e18.
    function price() external view returns (uint256) {
        return (uint256(reserve1) * 1e18) / uint256(reserve0);
    }
}
