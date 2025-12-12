// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract LoopBenchmark {
    uint256 public sink; //dummy storage to force transaction

    function standardLoop(uint256 n) external {
        uint256 sum = 0;
        for (uint256 i = 0; i < n; i++) {
            sum += i;
        }
        sink = sum; // write to storage to force real gas usage
    }

    function optimizedLoop(uint256 n) external {
        uint256 sum = 0;
        uint256 localN = n;
        for (uint256 i = 0; i < localN; i++) {
            sum += i;
        }
        sink = sum;
    }
}
