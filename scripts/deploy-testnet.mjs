import fs from "node:fs";
import path from "node:path";
import {
  createPublicClient,
  createWalletClient,
  defineChain,
  formatEther,
  http,
  parseEther,
} from "viem";
import { privateKeyToAccount } from "viem/accounts";

const CHAIN_ID = 46630;
const RPC_URL = process.env.ROBINHOOD_TESTNET_RPC_URL ?? "https://rpc.testnet.chain.robinhood.com";
const EXPLORER_URL = "https://explorer.testnet.chain.robinhood.com";
const privateKey = process.env.DEPLOYER_PRIVATE_KEY;

if ((process.env.NEXT_PUBLIC_STAKEFOLD_ENV ?? "testnet") !== "testnet") {
  throw new Error("Deployment blocked: NEXT_PUBLIC_STAKEFOLD_ENV must equal testnet.");
}

if (!privateKey || !/^0x[0-9a-fA-F]{64}$/.test(privateKey)) {
  throw new Error(
    "Set a throwaway, testnet-only DEPLOYER_PRIVATE_KEY in .env.local. Never use a real-funds key.",
  );
}

const chain = defineChain({
  id: CHAIN_ID,
  name: "Robinhood Chain Testnet",
  nativeCurrency: { name: "Testnet Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: { default: { http: [RPC_URL] } },
  blockExplorers: { default: { name: "Testnet Explorer", url: EXPLORER_URL } },
  testnet: true,
});

const account = privateKeyToAccount(privateKey);
const transport = http(RPC_URL);
const publicClient = createPublicClient({ chain, transport });
const walletClient = createWalletClient({ account, chain, transport });

const actualChainId = await publicClient.getChainId();
if (actualChainId !== CHAIN_ID) {
  throw new Error(`RPC chain mismatch: expected ${CHAIN_ID}, received ${actualChainId}. Deployment aborted.`);
}

const gasBalance = await publicClient.getBalance({ address: account.address });
if (gasBalance === 0n) {
  throw new Error(
    `Deployer ${account.address} has no testnet ETH. Fund it at https://faucet.testnet.chain.robinhood.com`,
  );
}

console.log(`Deploying from ${account.address}`);
console.log(`Testnet ETH balance: ${formatEther(gasBalance)} ETH`);

function artifact(file, name) {
  const location = path.join(process.cwd(), "artifacts", "contracts", file, `${name}.json`);
  return JSON.parse(fs.readFileSync(location, "utf8"));
}

async function wait(hash, label) {
  console.log(`${label}: ${EXPLORER_URL}/tx/${hash}`);
  const receipt = await publicClient.waitForTransactionReceipt({ hash });
  if (receipt.status !== "success") throw new Error(`${label} reverted: ${hash}`);
  return receipt;
}

const tokenArtifact = artifact("StakefoldTestToken.sol", "StakefoldTestToken");
const vaultArtifact = artifact("StakefoldVault.sol", "StakefoldVault");

const tokenHash = await walletClient.deployContract({
  abi: tokenArtifact.abi,
  bytecode: tokenArtifact.bytecode,
  args: [account.address],
});
const tokenReceipt = await wait(tokenHash, "Token deployment");
const tokenAddress = tokenReceipt.contractAddress;
if (!tokenAddress) throw new Error("Token deployment did not return a contract address.");

const vaultHash = await walletClient.deployContract({
  abi: vaultArtifact.abi,
  bytecode: vaultArtifact.bytecode,
  args: [tokenAddress, account.address],
});
const vaultReceipt = await wait(vaultHash, "Vault deployment");
const vaultAddress = vaultReceipt.contractAddress;
if (!vaultAddress) throw new Error("Vault deployment did not return a contract address.");

const rewardPool = parseEther(process.env.REWARD_POOL_STF ?? "100000");
const approveHash = await walletClient.writeContract({
  address: tokenAddress,
  abi: tokenArtifact.abi,
  functionName: "approve",
  args: [vaultAddress, rewardPool],
});
await wait(approveHash, "Reward approval");

const fundHash = await walletClient.writeContract({
  address: vaultAddress,
  abi: vaultArtifact.abi,
  functionName: "fundRewards",
  args: [rewardPool],
});
await wait(fundHash, "Reward funding");

const deployment = {
  environment: "testnet",
  chainId: CHAIN_ID,
  rpcUrl: RPC_URL,
  explorerUrl: EXPLORER_URL,
  deployer: account.address,
  token: tokenAddress,
  vault: vaultAddress,
  rewardPoolStf: process.env.REWARD_POOL_STF ?? "100000",
  deployedAt: new Date().toISOString(),
  deploymentBlock: Number(tokenReceipt.blockNumber),
  tokenDeploymentBlock: Number(tokenReceipt.blockNumber),
  vaultDeploymentBlock: Number(vaultReceipt.blockNumber),
  transactions: {
    tokenDeployment: tokenHash,
    vaultDeployment: vaultHash,
    rewardApproval: approveHash,
    rewardFunding: fundHash,
  },
};

const deploymentDir = path.join(process.cwd(), "deployments");
fs.mkdirSync(deploymentDir, { recursive: true });
fs.writeFileSync(
  path.join(deploymentDir, "robinhood-testnet.json"),
  JSON.stringify(deployment, null, 2),
);

const envPath = path.join(process.cwd(), ".env.local");
let env = fs.existsSync(envPath) ? fs.readFileSync(envPath, "utf8") : "";
function setEnv(key, value) {
  const entry = `${key}=${value}`;
  const pattern = new RegExp(`^${key}=.*$`, "m");
  env = pattern.test(env) ? env.replace(pattern, entry) : `${env.trim()}\n${entry}\n`;
}
setEnv("NEXT_PUBLIC_STAKEFOLD_ENV", "testnet");
setEnv("NEXT_PUBLIC_STF_TOKEN_ADDRESS", tokenAddress);
setEnv("NEXT_PUBLIC_STAKEFOLD_VAULT_ADDRESS", vaultAddress);
setEnv("NEXT_PUBLIC_STAKEFOLD_DEPLOYMENT_BLOCK", String(tokenReceipt.blockNumber));
fs.writeFileSync(envPath, `${env.trim()}\n`, { mode: 0o600 });

console.log("\nDeployment complete (TESTNET ONLY)");
console.log(`STF token: ${EXPLORER_URL}/address/${tokenAddress}`);
console.log(`Vault:     ${EXPLORER_URL}/address/${vaultAddress}`);
console.log("Public addresses were written to .env.local. Restart the Next.js server.");
