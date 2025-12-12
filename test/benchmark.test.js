const { ethers } = require("hardhat");

describe("So sánh Optimizer: ON vs OFF", function () {
    this.timeout(100000);

    async function getGasReport(contractName) {
        const Factory = await ethers.getContractFactory(contractName);

        // Đo Gas Deploy
        const contract = await Factory.deploy();
        const deploymentReceipt = await contract.deploymentTransaction().wait();

        // Đo Gas thực thi hàm
        const tx = await contract.complexCalc(100);
        const receipt = await tx.wait();

        return {
            deploy: deploymentReceipt.gasUsed,
            exec: receipt.gasUsed,
            size: (await ethers.provider.getCode(await contract.getAddress())).length / 2 - 1
        };
    }

    it("Nên in ra sự khác biệt về Bytecode và Gas", async function () {
        console.log("\n--- Đang biên dịch và đo lường... ---");

        const off = await getGasReport("OptimizeOff");
        const on = await getGasReport("OptimizeOn");

        console.log("\n" + "=".repeat(60));
        console.table([
            {
                "Hạng mục": "Kích thước Bytecode (Bytes)",
                "Optimizer OFF": off.size,
                "Optimizer ON": on.size,
                "Tiết kiệm": off.size - on.size
            },
            {
                "Hạng mục": "Gas Deployment",
                "Optimizer OFF": off.deploy.toString(),
                "Optimizer ON": on.deploy.toString(),
                "Tiết kiệm": (off.deploy - on.deploy).toString()
            },
            {
                "Hạng mục": "Gas Function Call",
                "Optimizer OFF": off.exec.toString(),
                "Optimizer ON": on.exec.toString(),
                "Tiết kiệm": (off.exec - on.exec).toString()
            }
        ]);
    });
});