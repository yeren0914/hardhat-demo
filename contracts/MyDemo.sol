// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract MyDemo {
    uint256 private value;

    event ValueChanged(uint256 newValue);

    constructor(uint256 _init) {
        value = _init;
    }

    function set(uint256 _v) external {
        value = _v;
        emit ValueChanged(_v);
    }

    function get() external view returns (uint256) {
        return value;
    }
}
