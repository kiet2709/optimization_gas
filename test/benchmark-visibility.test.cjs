const { ethers } = require("hardhat");

describe("Benchmark: public vs external", function () {
    this.timeout(2000000);

    it("runs 1000 benchmarks", async function () {
        const Factory = await ethers.getContractFactory("VisibilityBenchmark");
        const contract = await Factory.deploy();
        await contract.waitForDeployment();

        console.log("Contract deployed at:", await contract.getAddress());

        const RUNS = 1000;
        let totalPub = 0n;
        let totalExt = 0n;

        // Warm-up call
        await (await contract.incPublic(1)).wait();
        await (await contract.incExternal(1)).wait();

        console.log("Running visibility benchmark...");

        for (let i = 0; i < RUNS; i++) {
            let txPub = await contract.incPublic(i);
            let receiptPub = await txPub.wait();
            totalPub += receiptPub.gasUsed;

            let txExt = await contract.incExternal(i);
            let receiptExt = await txExt.wait();
            totalExt += receiptExt.gasUsed;
        }

        const avgPub = totalPub / BigInt(RUNS);
        const avgExt = totalExt / BigInt(RUNS);

        console.log("\n======= VISIBILITY GAS REPORT =======");
        console.log("Total public:   ", totalPub.toString());
        console.log("Total external: ", totalExt.toString());
        console.log("-------------------------------------");
        console.log("Average public:   ", avgPub.toString());
        console.log("Average external: ", avgExt.toString());
        console.log("=====================================\n");
    });
});
