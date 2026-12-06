// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {ERC20Burnable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import {ERC20Capped} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Capped.sol";
import {ERC20Pausable} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Pausable.sol";
import {ERC20Permit} from "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/// @notice Educational ERC-20: capped supply, burnable, pausable, gasless approvals (EIP-2612).
/// @dev Unaudited. Testnet use only.
contract StarterToken is ERC20, ERC20Burnable, ERC20Capped, ERC20Pausable, ERC20Permit, Ownable {
    constructor(address owner_, uint256 cap_, uint256 initialMint)
        ERC20("Starter Token", "STRT")
        ERC20Capped(cap_)
        ERC20Permit("Starter Token")
        Ownable(owner_)
    {
        _mint(owner_, initialMint);
    }

    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }

    function pause() external onlyOwner {
        _pause();
    }

    function unpause() external onlyOwner {
        _unpause();
    }

    // Required override: the three extensions each hook _update.
    function _update(address from, address to, uint256 value)
        internal
        override(ERC20, ERC20Capped, ERC20Pausable)
    {
        super._update(from, to, value);
    }
}
