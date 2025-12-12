// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract OptimizeOff { // Đổi tên thành OptimizeOn cho file kia
    uint256 public result;

    function complexCalc(uint256 x) public {
        uint256 temp = 0;
        for(uint256 i = 0; i < 200; i++) {
            // Logic lắt léo ép EVM phải tính toán stack liên tục
            uint256 val = (x + i) * 2;
            val = val / 2; 
            temp += val;
            
            if (i % 2 == 0) {
                temp += 1;
            } else {
                temp -= 1;
            }
        }
        result = temp;
    }
}