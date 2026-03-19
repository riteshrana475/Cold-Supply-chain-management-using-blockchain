const Web3 = require('web3');
const fs = require('fs');
const path = require('path');

const web3 = new Web3('http://127.0.0.1:7545');

const init = async () => {
    try {
        const configPath = path.resolve(__dirname, 'config.json');
        const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));

        const contract = new web3.eth.Contract(config.abi, config.contractAddress);
        const accounts = await web3.eth.getAccounts();

        console.log('Initializing contract with default values...');

        // Set initial temperature
        await contract.methods.updateTemp(20).send({ from: accounts[0], gas: 3000000 });
        console.log('✓ Initial temperature set to 20°C');

        // Set initial location
        await contract.methods.updateLocation('Warehouse (Delhi)').send({ from: accounts[0], gas: 3000000 });
        console.log('✓ Initial location set to Warehouse (Delhi)');

        console.log('\nContract initialized successfully!');

    } catch (error) {
        console.error('Initialization failed:', error.message);
    }
};

init();
