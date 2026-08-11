// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/// @title Stakefold Test Token
/// @notice A Robinhood Chain Testnet-only ERC-20 with no monetary value.
/// @dev The public faucet is rate-limited per address and globally capped.
contract StakefoldTestToken is ERC20, Ownable {
    uint256 public constant INITIAL_SUPPLY = 1_000_000 ether;
    uint256 public constant FAUCET_AMOUNT = 1_000 ether;
    uint256 public constant FAUCET_MINT_CAP = 250_000 ether;
    uint256 public constant FAUCET_COOLDOWN = 24 hours;

    uint256 public faucetMinted;
    bool public faucetEnabled = true;
    mapping(address account => uint256 timestamp) public lastFaucetClaim;

    error FaucetDisabled();
    error FaucetCapReached();
    error FaucetCooldownActive(uint256 nextClaimAt);

    event FaucetClaimed(address indexed account, uint256 amount);
    event FaucetStatusChanged(bool enabled);

    constructor(address initialOwner)
        ERC20("Stakefold Test Token", "STF")
        Ownable(initialOwner)
    {
        _mint(initialOwner, INITIAL_SUPPLY);
    }

    /// @notice Claims a small amount of test-only STF.
    /// @dev Each address may claim once per cooldown until the global faucet cap is reached.
    function claimFaucet() external {
        if (!faucetEnabled) revert FaucetDisabled();
        if (faucetMinted + FAUCET_AMOUNT > FAUCET_MINT_CAP) revert FaucetCapReached();

        uint256 previousClaim = lastFaucetClaim[msg.sender];
        uint256 nextClaimAt = previousClaim + FAUCET_COOLDOWN;
        if (previousClaim != 0 && block.timestamp < nextClaimAt) {
            revert FaucetCooldownActive(nextClaimAt);
        }

        lastFaucetClaim[msg.sender] = block.timestamp;
        faucetMinted += FAUCET_AMOUNT;
        _mint(msg.sender, FAUCET_AMOUNT);

        emit FaucetClaimed(msg.sender, FAUCET_AMOUNT);
    }

    /// @notice Owner-controlled minting for test setup and reward-pool funding.
    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }

    function setFaucetEnabled(bool enabled) external onlyOwner {
        faucetEnabled = enabled;
        emit FaucetStatusChanged(enabled);
    }
}
