const Web3 = require('web3');
const fs = require('fs');
const path = require('path');
const solc = require('solc');

// Connect to Ganache
const ganacheUrl = process.env.GANACHE_URL || 'http://127.0.0.1:7545';
const web3 = new Web3(ganacheUrl);

const deploy = async () => {
    try {
        const accounts = await web3.eth.getAccounts();
        console.log('Attempting to deploy from account', accounts[0]);

        // Read Contract Source
        const contractPath = path.resolve(__dirname, '../contracts/SupplyChain.sol');
        const source = fs.readFileSync(contractPath, 'utf8');

        // Compile Contract
        const input = {
            language: 'Solidity',
            sources: {
                'SupplyChain.sol': {
                    content: source,
                },
            },
            settings: {
                evmVersion: 'shanghai',
                outputSelection: {
                    '*': {
                        '*': ['*'],
                    },
                },
            },
        };

        const output = JSON.parse(solc.compile(JSON.stringify(input)));
        
        if (output.errors) {
            output.errors.forEach(err => {
                console.error(err.formattedMessage);
            });
            if (output.errors.some(err => err.severity === 'error')) {
                throw new Error('Compilation failed');
            }
        }

        const contractFile = output.contracts['SupplyChain.sol']['SupplyChain'];
        const abi = contractFile.abi;
        const bytecode = contractFile.evm.bytecode.object;

        // Deploy Contract
        const contract = new web3.eth.Contract(abi);
        const deployTx = contract.deploy({ data: bytecode });
        
        const gas = await deployTx.estimateGas();
        const instance = await deployTx.send({
            from: accounts[0],
            gas: gas + 1000000, // Add buffer
        });

        console.log('Contract deployed to', instance.options.address);

        // Save Config
        const config = {
            contractAddress: instance.options.address,
            abi: abi
        };

        fs.writeFileSync(
            path.resolve(__dirname, 'config.json'),
            JSON.stringify(config, null, 2)
        );
        console.log('Config saved to config.json');

    } catch (error) {
        console.error('Deployment failed:', error);
    }
};

deploy();
