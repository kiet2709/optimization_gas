// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract GasBenchmark {
    uint256 public value256;
    uint128 public value128;

    function setUint256(uint256 x) public {
        value256 = x;
    }

    function setUint128(uint128 x) public {
        value128 = x;
    }
}
