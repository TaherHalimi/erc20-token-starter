require("@nomicfoundation/hardhat-toolbox");

// Set SEPOLIA_RPC_URL and DEPLOYER_KEY in your shell (never commit them).
const { SEPOLIA_RPC_URL, DEPLOYER_KEY } = process.env;

module.exports = {
  solidity: { version: "0.8.24", settings: { optimizer: { enabled: true, runs: 200 }, evmVersion: "cancun" } },
  networks: SEPOLIA_RPC_URL && DEPLOYER_KEY
    ? { sepolia: { url: SEPOLIA_RPC_URL, accounts: [DEPLOYER_KEY] } }
    : {},
};
