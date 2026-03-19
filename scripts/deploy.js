const Web3 = require('web3');
const fs = require('fs');
const path = require('path');
const solc = require('solc');

// Connect to Ganache
const web3 = new Web3('http://127.0.0.1:7545');

const contractPath = path.resolve(__dirname, '../contracts', 'SupplyChain.sol');
const source = fs.readFileSync(contractPath, 'utf8');

const input = {
    language: 'Solidity',
    sources: {
        'SupplyChain.sol': {
            content: source,
        },
    },
    settings: {
        outputSelection: {
            '*': {
                '*': ['*'],
            },
        },
    },
};

const output = JSON.parse(solc.compile(JSON.stringify(input)));
const contractABI = output.contracts['SupplyChain.sol']['SupplyChain'].abi;
const contractBytecode = output.contracts['SupplyChain.sol']['SupplyChain'].evm.bytecode.object;

const deploy = async () => {
    const accounts = await web3.eth.getAccounts();
    console.log('Deploying from account:', accounts[0]);

    const result = await new web3.eth.Contract(contractABI)
        .deploy({ data: contractBytecode })
        .send({ gas: '3000000', from: accounts[0] });

    console.log('Contract deployed to:', result.options.address);

    // Save address and ABI to backend config
    const configPath = path.resolve(__dirname, '../backend/config.json');
    const config = {
        contractAddress: result.options.address,
        abi: contractABI
    };
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
    console.log('Config saved to:', configPath);
};

deploy();
