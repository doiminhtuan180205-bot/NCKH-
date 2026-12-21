import { expect } from "chai";
import { network } from "hardhat";

describe("Placeholder", function () {
  it("returns a message", async function () {
    const { ethers } = await network.create();
    const placeholder = await ethers.deployContract("Placeholder");

    expect(await placeholder.message()).to.equal("Placeholder ready");
  });
});
