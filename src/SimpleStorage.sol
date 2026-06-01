// SPDX-License-Identifier: MIT
pragma solidity ^0.8.35;

contract SimpleStorage {
    uint256 public numbers;
    address public owner;


    constructor() {
        numbers = 0;
        owner = msg.sender;
    }

    function retrieve() public view returns (uint256) {
        return numbers;
    }

    function store(uint256 _number) public {
        require(msg.sender == owner, "Only the owner can store a number.");
        numbers = _number;
    }
    
    function transferOwnership(address newOwner) public {
        require(msg.sender == owner, "Only the current owner can transfer ownership.");
        require(newOwner != address(0), "New owner cannot be the zero address.");
        owner = newOwner;
    }
}