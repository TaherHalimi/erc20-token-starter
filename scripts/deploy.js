const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  const cap = ethers.parseEther("1000000");
  const initial = ethers.parseEther("100000");
  const token = await ethers.deployContract("StarterToken", [deployer.address, cap, initial]);
  await token.waitForDeployment();
  console.log("StarterToken deployed to", await token.getAddress());
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
