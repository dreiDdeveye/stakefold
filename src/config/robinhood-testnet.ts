import { defineChain } from "viem";

/**
 * Robinhood Chain Testnet configuration.
 * Source of truth: https://docs.robinhood.com/chain/connecting/
 * Last verified: 2026-08-11
 *
 * Testnet only. Testnet ETH and tokens have no monetary value.
 */
export const ROBINHOOD_TESTNET_CHAIN_ID = 46630 as const;

export const robinhoodTestnet = defineChain({
  id: ROBINHOOD_TESTNET_CHAIN_ID,
  name: "Robinhood Chain Testnet",
  nativeCurrency: {
    name: "Testnet Ether",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: {
    default: {
      http: ["https://rpc.testnet.chain.robinhood.com"],
    },
    public: {
      http: ["https://rpc.testnet.chain.robinhood.com"],
    },
  },
  blockExplorers: {
    default: {
      name: "Robinhood Chain Testnet Explorer",
      url: "https://explorer.testnet.chain.robinhood.com",
    },
  },
  testnet: true,
});

export const robinhoodTestnetDetails = {
  name: robinhoodTestnet.name,
  chainId: ROBINHOOD_TESTNET_CHAIN_ID,
  rpcUrl: robinhoodTestnet.rpcUrls.default.http[0],
  explorerUrl: robinhoodTestnet.blockExplorers.default.url,
  faucetUrl: "https://faucet.testnet.chain.robinhood.com",
  currencySymbol: robinhoodTestnet.nativeCurrency.symbol,
} as const;
