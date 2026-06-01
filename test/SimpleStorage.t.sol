// SPDX- License-Identifier: MIT
pragma solidity ^0.8.35;

import {Test} from "forge-std/Test.sol";
import {SimpleStorage} from "../src/SimpleStorage.sol";

contract SimpleStorageTest is Test {
    SimpleStorage simpleStorage;

    function setUp() public {
        simpleStorage = new SimpleStorage();
    }

    function testInitialValue() public {
        uint256 expected = 0;
        assertEq(simpleStorage.retrieve(), expected, "Initial value should be 0");
    }

    function testStoreValue() public {
        uint256 newValue = 42;
        simpleStorage.store(newValue);
        assertEq(simpleStorage.retrieve(), newValue, "Stored value should be 42");
    }

    function testOnlyOwnerCanStore() public {
        address nonOwner = address(0x123);
        vm.prank(nonOwner);
        vm.expectRevert("Only the owner can store a number.");
        simpleStorage.store(100);
    }

    function testTransferOwnership() public {
        address newOwner = address(0x456);
        simpleStorage.transferOwnership(newOwner);
        assertEq(simpleStorage.owner(), newOwner, "Ownership should be transferred to the new owner");
    }

    function testOnlyCurrentOwnerCanTransferOwnership() public {
        address nonOwner = address(0x123);
        vm.prank(nonOwner);
        vm.expectRevert("Only the current owner can transfer ownership.");
        simpleStorage.transferOwnership(address(0x789));
    }
}