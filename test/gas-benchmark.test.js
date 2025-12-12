const { ethers } = require("hardhat");

describe("Gas Benchmark uint256 vs uint128", function () {
    this.timeout(2000000);

    it("should benchmark gas for 1000 runs", async function () {
        const GasBenchmark = await ethers.getContractFactory("GasBenchmark");
        const contract = await GasBenchmark.deploy();
        await contract.waitForDeployment();

        console.log("Benchmark contract deployed at:", await contract.getAddress());

        const RUNS = 1000;

        let totalGas128 = 0n;
        let totalGas256 = 0n;

        // làm nóng storage để tránh lần đầu SSTORE tốn 20k gas
        await (await contract.setUint256(1)).wait();
        await (await contract.setUint128(1)).wait();

        console.log("Running 1000 iterations...");

        for (let i = 0; i < RUNS; i++) {
            // uint256
            const tx1 = await contract.setUint256(i);
            const receipt1 = await tx1.wait();
            totalGas256 += receipt1.gasUsed;

            // uint128
            const tx2 = await contract.setUint128(i);
            const receipt2 = await tx2.wait();
            totalGas128 += receipt2.gasUsed;
        }

        const avg256 = totalGas256 / BigInt(RUNS);
        const avg128 = totalGas128 / BigInt(RUNS);

        console.log("\n======= GAS REPORT (1000 runs) =======");
        console.log("Total Gas uint256:", totalGas256.toString());
        console.log("Total Gas uint128:", totalGas128.toString());
        console.log("--------------------------------------");
        console.log("Average Gas uint256:", avg256.toString());
        console.log("Average Gas uint128:", avg128.toString());
        console.log("======================================\n");
    });
});
