# erc20-token-starter

A small, tested ERC-20 you can fork to launch your own token on a testnet.

| Feature | How |
|---|---|
| Capped supply | OpenZeppelin `ERC20Capped`, owner mints up to the cap |
| Burn | any holder can burn their own tokens |
| Pause | owner can freeze all transfers in an emergency |
| Gasless approvals | EIP-2612 `permit` |
| Owner-only admin | `Ownable` (OpenZeppelin v5) |

> Educational and **unaudited**. Use on testnets only.

## Quick start

```bash
npm install
npx hardhat test
```

## Deploy to Sepolia

```bash
export SEPOLIA_RPC_URL=<your rpc url>
export DEPLOYER_KEY=<a throwaway test key>
npx hardhat run scripts/deploy.js --network sepolia
```

Edit the name, symbol, cap and initial mint in `contracts/StarterToken.sol` and `scripts/deploy.js`.

## What the tests cover

Initial mint, owner-only minting, cap enforcement, burning, pause/unpause, and a signed `permit` followed by `transferFrom`.

## Stack

Solidity 0.8.24, Hardhat 2, OpenZeppelin Contracts 5, ethers v6.

## License

MIT
