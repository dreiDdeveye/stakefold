import type { Hash } from "viem";

export type TransactionMethod =
  | "approve"
  | "stake"
  | "claimRewards"
  | "unstake"
  | "faucet";

export type TransactionPhase =
  | "idle"
  | "wallet"
  | "submitting"
  | "confirming"
  | "confirmed"
  | "error";

export type TransactionState = {
  phase: TransactionPhase;
  method?: TransactionMethod;
  label?: string;
  amount?: bigint;
  hash?: Hash;
  blockNumber?: bigint;
  message?: string;
  technicalDetails?: string;
};

export const idleTransaction: TransactionState = { phase: "idle" };

export function transactionTechnicalDetails(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}

export function transactionErrorMessage(error: unknown) {
  if (!(error instanceof Error)) return "The transaction could not be completed.";
  const message = error.message;
  if (/rejected|denied|user rejected/i.test(message)) return "The wallet request was declined.";
  if (/insufficient funds|insufficient gas/i.test(message)) return "Insufficient testnet ETH for gas.";
  if (/wrong chain|chain mismatch|chain.*not configured/i.test(message)) return "Switch to Robinhood Chain Testnet and try again.";
  if (/disconnected|connector not connected/i.test(message)) return "The wallet disconnected before submission.";
  if (/revert|execution reverted/i.test(message)) return "The contract reverted this transaction.";
  if (/rpc|http request|fetch failed/i.test(message)) return "The testnet RPC did not respond. No state was assumed; try again.";
  if (/cooldown/i.test(message)) return "This wallet has already used the faucet during the current cooldown.";
  if (/underfunded/i.test(message)) return "The test reward pool needs to be funded before this claim can complete.";
  const firstLine = message.split("\n")[0];
  return firstLine.length > 180 ? `${firstLine.slice(0, 177)}…` : firstLine;
}
