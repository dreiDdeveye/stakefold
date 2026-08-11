// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/// @title Stakefold Vault
/// @notice Testnet-only STF staking prototype with a deterministic 10% test APY.
/// @dev Rewards come from an explicitly funded pool; the vault cannot mint tokens.
contract StakefoldVault is Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    uint256 public constant REWARD_RATE_NUMERATOR = 10;
    uint256 public constant REWARD_RATE_DENOMINATOR = 100;
    uint256 public constant SECONDS_PER_YEAR = 365 days;

    IERC20 public immutable stakingToken;
    uint256 public totalStaked;

    mapping(address account => uint256 amount) private _balances;
    mapping(address account => uint256 amount) private _accruedRewards;
    mapping(address account => uint256 timestamp) public rewardCheckpoint;

    error ZeroAmount();
    error InsufficientStake(uint256 requested, uint256 available);
    error NoRewards();
    error RewardPoolUnderfunded(uint256 requested, uint256 available);
    error InvalidToken();

    event Staked(address indexed account, uint256 amount);
    event Unstaked(address indexed account, uint256 amount);
    event RewardPaid(address indexed account, uint256 amount);
    event RewardPoolFunded(address indexed funder, uint256 amount);
    event ExcessRewardsRecovered(address indexed recipient, uint256 amount);

    constructor(address token, address initialOwner) Ownable(initialOwner) {
        if (token == address(0)) revert InvalidToken();
        stakingToken = IERC20(token);
    }

    modifier updateReward(address account) {
        _checkpoint(account);
        _;
    }

    function stake(uint256 amount)
        external
        nonReentrant
        updateReward(msg.sender)
    {
        if (amount == 0) revert ZeroAmount();

        stakingToken.safeTransferFrom(msg.sender, address(this), amount);
        _balances[msg.sender] += amount;
        totalStaked += amount;

        emit Staked(msg.sender, amount);
    }

    function unstake(uint256 amount)
        external
        nonReentrant
        updateReward(msg.sender)
    {
        if (amount == 0) revert ZeroAmount();
        uint256 staked = _balances[msg.sender];
        if (amount > staked) revert InsufficientStake(amount, staked);

        unchecked {
            _balances[msg.sender] = staked - amount;
            totalStaked -= amount;
        }
        stakingToken.safeTransfer(msg.sender, amount);

        emit Unstaked(msg.sender, amount);
    }

    function claimRewards()
        external
        nonReentrant
        updateReward(msg.sender)
    {
        uint256 reward = _accruedRewards[msg.sender];
        if (reward == 0) revert NoRewards();

        uint256 available = availableRewards();
        if (reward > available) revert RewardPoolUnderfunded(reward, available);

        _accruedRewards[msg.sender] = 0;
        stakingToken.safeTransfer(msg.sender, reward);

        emit RewardPaid(msg.sender, reward);
    }

    /// @notice Funds rewards using STF already held by the funder.
    /// @dev The owner must first approve this vault to transfer STF.
    function fundRewards(uint256 amount) external nonReentrant {
        if (amount == 0) revert ZeroAmount();
        stakingToken.safeTransferFrom(msg.sender, address(this), amount);
        emit RewardPoolFunded(msg.sender, amount);
    }

    /// @notice Returns the principal currently staked by an account.
    function balanceOf(address account) external view returns (uint256) {
        return _balances[account];
    }

    /// @notice Returns accrued plus timestamp-derived pending rewards.
    function earned(address account) public view returns (uint256) {
        uint256 checkpoint = rewardCheckpoint[account];
        if (checkpoint == 0) return _accruedRewards[account];

        uint256 elapsed = block.timestamp - checkpoint;
        uint256 pending = (
            _balances[account] * elapsed * REWARD_RATE_NUMERATOR
        ) / (SECONDS_PER_YEAR * REWARD_RATE_DENOMINATOR);

        return _accruedRewards[account] + pending;
    }

    /// @notice Reward tokens available beyond protected user principal.
    function availableRewards() public view returns (uint256) {
        uint256 vaultBalance = stakingToken.balanceOf(address(this));
        return vaultBalance > totalStaked ? vaultBalance - totalStaked : 0;
    }

    /// @notice Allows the owner to recover only excess rewards, never staked principal.
    function recoverExcessRewards(address recipient, uint256 amount)
        external
        onlyOwner
        nonReentrant
    {
        uint256 available = availableRewards();
        if (amount > available) revert RewardPoolUnderfunded(amount, available);
        stakingToken.safeTransfer(recipient, amount);
        emit ExcessRewardsRecovered(recipient, amount);
    }

    function _checkpoint(address account) internal {
        if (account == address(0)) return;

        uint256 previous = rewardCheckpoint[account];
        if (previous != 0) {
            uint256 elapsed = block.timestamp - previous;
            _accruedRewards[account] += (
                _balances[account] * elapsed * REWARD_RATE_NUMERATOR
            ) / (SECONDS_PER_YEAR * REWARD_RATE_DENOMINATOR);
        }
        rewardCheckpoint[account] = block.timestamp;
    }
}
