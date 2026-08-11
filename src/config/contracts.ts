import { isAddress, zeroAddress, type Address } from "viem";

const tokenAddress = process.env.NEXT_PUBLIC_STF_TOKEN_ADDRESS;
const vaultAddress = process.env.NEXT_PUBLIC_STAKEFOLD_VAULT_ADDRESS;

function validContractAddress(value: string | undefined): value is Address {
  return Boolean(value && isAddress(value) && value.toLowerCase() !== zeroAddress);
}

export const stakefoldContractsConfigured =
  validContractAddress(tokenAddress) && validContractAddress(vaultAddress);

export const stakefoldContracts = {
  token: (validContractAddress(tokenAddress) ? tokenAddress : zeroAddress) as Address,
  vault: (validContractAddress(vaultAddress) ? vaultAddress : zeroAddress) as Address,
  deploymentBlock: BigInt(process.env.NEXT_PUBLIC_STAKEFOLD_DEPLOYMENT_BLOCK ?? "0"),
} as const;
