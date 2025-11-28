import { expect } from "chai";
import { network } from "hardhat";
const { ethers } = await network.connect();

describe("MyDemo", function () {
  it("should set owner", async () => {
    const Demo = await ethers.getContractFactory("MyDemo");
    const demo = await Demo.deploy();
    await demo.waitForDeployment();

    const [owner] = await ethers.getSigners();
    expect(await demo.owner()).to.equal(owner.address);
  });
});
