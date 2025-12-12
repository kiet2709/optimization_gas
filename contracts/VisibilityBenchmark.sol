// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract VisibilityBenchmark {
    uint256 public counter1;
    uint256 public counter2;

    // public function
    function incPublic(uint256 x) public {
        counter1 = x;
    }

    // external function
    function incExternal(uint256 x) external {
        counter2 = x;
    }
}
