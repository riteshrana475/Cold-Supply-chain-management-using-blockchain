// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SupplyChain {
    uint public temperature;
    bool public alert;
    string public lastLocation;

    event TempUpdated(uint temp, bool alert);
    event LocationUpdated(string loc);

    function updateTemp(uint _temp) public {
        temperature = _temp;
        if (temperature > 30) {
            alert = true;
        } else {
            alert = false;
        }
        emit TempUpdated(temperature, alert);
    }

    function updateLocation(string memory _loc) public {
        lastLocation = _loc;
        emit LocationUpdated(lastLocation);
    }
}
