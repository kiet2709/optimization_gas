const { ethers } = require("hardhat");

async function main() {
    const GasTest = await ethers.getContractFactory("GasTest");
    const contract = await GasTest.deploy();

    await contract.waitForDeployment();
    const addr = await contract.getAddress();
    console.log("Contract deployed at:", addr);

    // Benchmark uint256
    const tx1 = await contract.setUint256(123456);
    const receipt1 = await tx1.wait();
    console.log("setUint256 Gas Used:", receipt1.gasUsed);

    // Benchmark uint128
    const tx2 = await contract.setUint128(123456);
    const receipt2 = await tx2.wait();
    console.log("setUint128 Gas Used:", receipt2.gasUsed);
}

main().catch(err => {
    console.error(err);
    process.exit(1);
});
