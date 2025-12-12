// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract OptimizeCompare {
    uint256 public a;

    // Hàm bình thường
    function setNormal(uint256 x) public {
        a = x;
    }

    // Hàm dùng Assembly (để xem sự khác biệt với code tay)
    function setAssembly(uint256 x) public {
        assembly {
            sstore(a.slot, x)
        }
    }
}