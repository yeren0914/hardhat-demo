import { network } from "hardhat";
const { ethers } = await network.connect();

async function main() {
  const contract = await ethers.getContractAt(
    "MyDemo",
    "<DEPLOYED_ADDRESS>"
  );

  console.log("Owner:", await contract.owner());
  console.log("Balance:", await contract.getBalance());
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
