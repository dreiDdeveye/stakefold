# Stakefold — Phase 5 Testnet Release

Stakefold is an independent, non-custodial staking protocol interface built for Robinhood Chain Testnet.

> **TESTNET ONLY:** STF, testnet ETH, and test rewards have no monetary value. Stakefold is not affiliated with, endorsed by, sponsored by, or operated by Robinhood.

## Deployed contracts

- **STF Token:** `0x948cc9b5004967074b07dded9dcb59b8e91200c9`
- **Stakefold Vault:** `0x2cbd6803f24b41e0ffc841fcde039bd068167891`
- **Deployment block:** `99579995`
- **Network:** Robinhood Chain Testnet (`46630`)

Public deployment transactions and completed onchain verification are recorded in `deployments/robinhood-testnet.json`.

## Phase 5 release experience

- Premium protocol landing page at `/`
- Focused staking application at `/app`
- Concise protocol and security documentation at `/docs`
- Persistent TESTNET labeling and connected-wallet menu
- Live STF wallet balance, allowance, position, rewards, total stake, reward pool, and contract-configured APR
- Approval, multiple staking, partial/full unstaking, reward claiming, and test-token faucet
- Transaction lifecycle UI: wallet confirmation, testnet confirmation, success, errors, method, amount, hash, block, and explorer links
- Activity reconstructed from actual `Approval`, `Staked`, `RewardPaid`, and `Unstaked` contract events
- Active-position start date derived from the current onchain staking cycle
- Contract address copying and explorer verification
- Account/network changes automatically re-read contract state
- No localStorage-authoritative balances or fabricated history

## Source structure

```text
contracts/                    Deployed Solidity sources (unchanged in Phase 3)
deployments/                  Public deployment and verification record
src/config/                   Testnet, addresses, environment, wagmi
src/contracts/                Typed frontend ABIs
src/hooks/                    Onchain activity reader
src/lib/blockchain/           Transaction state and error handling
src/lib/formatters/           Token/address/time formatting
src/components/staking/       Staking and position interface
src/components/transaction/   Transaction lifecycle and activity
src/components/protocol/      Protocol metrics and contracts
src/components/wallet/        Wallet and network handling
```

## Network configuration

The isolated network source is `src/config/robinhood-testnet.ts`, verified against the official Robinhood Chain documentation:

- Chain ID: `46630`
- RPC: `https://rpc.testnet.chain.robinhood.com`
- Explorer: `https://explorer.testnet.chain.robinhood.com`
- Faucet: `https://faucet.testnet.chain.robinhood.com`
- Docs: https://docs.robinhood.com/chain/connecting/

No Robinhood Chain Mainnet transport is configured.

## Contracts

### StakefoldTestToken

- OpenZeppelin ERC-20
- 1,000,000 STF initial supply
- Owner-controlled test minting
- 1,000 STF public test faucet
- 24-hour wallet cooldown
- 250,000 STF public-faucet cap

### StakefoldVault

- `stake(amount)`
- `unstake(amount)`
- `claimRewards()`
- `earned(account)`
- `balanceOf(account)`
- `fundRewards(amount)`
- SafeERC20 and reentrancy protection
- Explicitly funded reward pool

The deterministic test reward formula is executed in Solidity using `block.timestamp`:

```text
pending reward = staked amount × elapsed seconds × 10
                 ─────────────────────────────────────
                         365 days × 100
```

The frontend reads the contract’s reward-rate constants and `earned(address)`. It never increments rewards locally.

## Run

```bash
npm install
npm run contracts:compile
npm run dev
```

For a stable production preview:

```bash
npm run build
npm start
```

## Verification

```bash
npm run contracts:compile
npm run typecheck
npm run build
npm audit --omit=dev
```

Never commit `.env.local`, expose `DEPLOYER_PRIVATE_KEY` through a `NEXT_PUBLIC_*` variable, or use the testnet deployer with real assets.
