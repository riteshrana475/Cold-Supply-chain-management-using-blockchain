const express = require('express');
const Web3 = require('web3');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

// Connect to Ganache
const ganacheUrl = process.env.GANACHE_URL || 'http://127.0.0.1:7545';
const web3 = new Web3(ganacheUrl);

// Load Contract Config
const configPath = path.resolve(__dirname, 'config.json');
let contract;
let contractAddress;

const initContract = () => {
    try {
        if (fs.existsSync(configPath)) {
            const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
            contractAddress = config.contractAddress;
            contract = new web3.eth.Contract(config.abi, contractAddress);
            console.log('Contract initialized at:', contractAddress);
        } else {
            console.log('Config file not found. Please deploy the contract first.');
        }
    } catch (error) {
        console.error('Error initializing contract:', error);
    }
};

initContract();

// Helper for transaction with retry
const sendTransaction = async (method, args) => {
    const accounts = await web3.eth.getAccounts();
    const from = accounts[0];
    let retries = 3;

    while (retries > 0) {
        try {
            const result = await method(...args).send({ from, gas: 3000000 });
            return result;
        } catch (error) {
            console.error(`Transaction failed. Retrying... (${retries} left)`);
            retries--;
            if (retries === 0) throw error;
            await new Promise(res => setTimeout(res, 1000));
        }
    }
};

app.post('/updateTemp', async (req, res) => {
    const { temperature } = req.body;
    if (!contract) return res.status(500).json({ error: 'Contract not initialized' });

    try {
        await sendTransaction(contract.methods.updateTemp, [temperature]);
        res.json({ success: true, message: 'Temperature updated' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/updateLocation', async (req, res) => {
    const { location } = req.body;
    if (!contract) return res.status(500).json({ error: 'Contract not initialized' });

    try {
        await sendTransaction(contract.methods.updateLocation, [location]);
        res.json({ success: true, message: 'Location updated' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/latest', async (req, res) => {
    if (!contract) return res.status(500).json({ error: 'Contract not initialized' });

    try {
        const temp = await contract.methods.temperature().call();
        const alert = await contract.methods.alert().call();
        const loc = await contract.methods.lastLocation().call();

        res.json({
            temperature: temp,
            alert: alert,
            location: loc,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(port, () => {
    console.log(`Backend running on http://localhost:${port}`);
});
