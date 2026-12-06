const { expect } = require("chai");
const { ethers } = require("hardhat");

const e = ethers.parseEther;

async function setup() {
  const [owner, alice, bob] = await ethers.getSigners();
  const token = await ethers.deployContract("StarterToken", [owner.address, e("1000"), e("100")]);
  return { token, owner, alice, bob };
}

describe("StarterToken", () => {
  it("mints the initial supply to the owner", async () => {
    const { token, owner } = await setup();
    expect(await token.balanceOf(owner.address)).to.equal(e("100"));
  });

  it("only the owner can mint, and never past the cap", async () => {
    const { token, alice } = await setup();
    await expect(token.connect(alice).mint(alice.address, 1n)).to.be.revertedWithCustomError(
      token,
      "OwnableUnauthorizedAccount"
    );
    await expect(token.mint(alice.address, e("901"))).to.be.revertedWithCustomError(
      token,
      "ERC20ExceededCap"
    );
    await token.mint(alice.address, e("900"));
    expect(await token.totalSupply()).to.equal(e("1000"));
  });

  it("burns reduce total supply", async () => {
    const { token, owner } = await setup();
    await token.burn(e("10"));
    expect(await token.totalSupply()).to.equal(e("90"));
    expect(await token.balanceOf(owner.address)).to.equal(e("90"));
  });

  it("pause blocks transfers, unpause restores them", async () => {
    const { token, alice } = await setup();
    await token.pause();
    await expect(token.transfer(alice.address, 1n)).to.be.revertedWithCustomError(
      token,
      "EnforcedPause"
    );
    await token.unpause();
    await token.transfer(alice.address, 1n);
    expect(await token.balanceOf(alice.address)).to.equal(1n);
  });

  it("only the owner can pause", async () => {
    const { token, alice } = await setup();
    await expect(token.connect(alice).pause()).to.be.revertedWithCustomError(
      token,
      "OwnableUnauthorizedAccount"
    );
  });

  it("permit lets a spender pull tokens with a signature", async () => {
    const { token, owner, alice } = await setup();
    const { chainId } = await ethers.provider.getNetwork();
    const deadline = (await ethers.provider.getBlock("latest")).timestamp + 3600;
    const domain = {
      name: "Starter Token",
      version: "1",
      chainId,
      verifyingContract: await token.getAddress(),
    };
    const types = {
      Permit: [
        { name: "owner", type: "address" },
        { name: "spender", type: "address" },
        { name: "value", type: "uint256" },
        { name: "nonce", type: "uint256" },
        { name: "deadline", type: "uint256" },
      ],
    };
    const value = e("5");
    const nonce = await token.nonces(owner.address);
    const sig = ethers.Signature.from(
      await owner.signTypedData(domain, types, {
        owner: owner.address,
        spender: alice.address,
        value,
        nonce,
        deadline,
      })
    );
    await token.permit(owner.address, alice.address, value, deadline, sig.v, sig.r, sig.s);
    await token.connect(alice).transferFrom(owner.address, alice.address, value);
    expect(await token.balanceOf(alice.address)).to.equal(value);
  });
});
