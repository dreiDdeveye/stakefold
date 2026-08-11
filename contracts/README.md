# Stakefold Phase 2 contracts

These contracts are for **Robinhood Chain Testnet only**. STF and all displayed rewards have no monetary value.

## Contracts

- `StakefoldTestToken.sol` — OpenZeppelin ERC-20, 1,000,000 STF initial supply, owner-only minting, and a rate-limited/capped public test faucet.
- `StakefoldVault.sol` — STF staking, unstaking, funded rewards, and timestamp-based reward accounting.

## Test reward formula

The prototype uses a deterministic 10% test APY:

```text
pending reward = staked amount × elapsed seconds × 10
                 ─────────────────────────────────────
                         365 days × 100
```

The formula is executed by the Solidity contract using `block.timestamp`. The frontend only reads `earned(account)` and never simulates rewards locally.

## Reward funding and principal safety

The vault cannot mint STF. Rewards must be transferred into the vault with `fundRewards(amount)`. `availableRewards()` is the vault token balance minus `totalStaked`, so reward claims and owner recovery cannot consume recorded staking principal.

## Faucet controls

- 1,000 STF per claim
- 24-hour cooldown per address
- 250,000 STF global public-faucet mint cap
- Owner can disable the faucet

Owner-only minting remains available strictly for test setup and funding. Do not deploy these contracts to a production network.
