const { ethers } = require("hardhat");

async function runBenchmark(factory, fnName, iterations = 200) {
    const contract = await factory.deploy();
    await contract.waitForDeployment();

    // Warm-up: call once to avoid first SSTORE cost
    await (await contract[fnName](1n)).wait();

    let totalGas = 0n;
    for (let i = 0; i < iterations; i++) {
        const tx = await contract[fnName](BigInt(i + 2));
        const receipt = await tx.wait();
        totalGas += receipt.gasUsed;
    }

    const avgGas = totalGas / BigInt(iterations);
    return { totalGas, avgGas };
}

describe("Benchmark Loop (Ethers v6 fixed)", function () {
    this.timeout(300000);

    it("Run standard vs optimized loops", async function () {
        const Loop = await ethers.getContractFactory("LoopBenchmark");

        console.log("\n-- Standard Loop --");
        const std = await runBenchmark(Loop, "standardLoop", 200);
        console.log(`Total Gas: ${std.totalGas.toString()}, Avg Gas: ${std.avgGas.toString()}`);

        console.log("\n-- Optimized Loop --");
        const opt = await runBenchmark(Loop, "optimizedLoop", 200);
        console.log(`Total Gas: ${opt.totalGas.toString()}, Avg Gas: ${opt.avgGas.toString()}`);

        console.log("\n-- Summary --");
        console.log(`Gas saved per call: ${(std.avgGas - opt.avgGas).toString()}`);
        console.log(`Gas saved total: ${(std.totalGas - opt.totalGas).toString()}`);
    });
});
