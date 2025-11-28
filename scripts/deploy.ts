// scripts/deploy-my-demo.ts
import { network } from "hardhat";

const { ethers, networkName } = await network.connect();

async function main() {
  console.log(`Deploying MyDemo to network: ${networkName} ...`);

  // 部署合约，构造参数传入一个初始值 123
  const myDemo = await ethers.deployContract("MyDemo", [123n]);

  // 对于 hardhat-ethers，deployContract 内部会等交易上链
  const address = await myDemo.getAddress();

  console.log("MyDemo deployed at:", address);

  // 尝试调用一下合约（读写示例）
  console.log("Current value =", (await myDemo.get()).toString());

  const tx = await myDemo.set(456n);
  console.log("Waiting for set(456) tx to be mined...");
  await tx.wait(1);

  console.log("New value =", (await myDemo.get()).toString());
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
