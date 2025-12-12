const { ethers } = require("hardhat");

describe("Optimizer Benchmark", function () {
    it("Run", async () => {
        const Factory = await ethers.getContractFactory("OptimizeCompare");
        const contract = await Factory.deploy();
        await contract.waitForDeployment();

        // Chỉ test hàm setNormal vì đây là hàm chịu ảnh hưởng rõ nhất bởi Optimizer
        let totalGas = 0n;
        for (let i = 1; i <= 20; i++) {
            const tx = await contract.setNormal(i);
            const receipt = await tx.wait();
            totalGas += receipt.gasUsed;
        }

        const avg = totalGas / 20n;
        // In ra một dòng đặc biệt để script cha bắt được
        console.log(`RESULT_GAS:${avg}`);
    });
});