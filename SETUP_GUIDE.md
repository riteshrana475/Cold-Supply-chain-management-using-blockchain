# 🚀 Supply Chain DApp - Complete Setup Guide

This guide will walk you through setting up and running the entire Supply Chain Blockchain project from scratch.

---

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Project Overview](#project-overview)
3. [Step-by-Step Setup](#step-by-step-setup)
4. [Running the Application](#running-the-application)
5. [Using the Dashboard](#using-the-dashboard)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before starting, ensure you have the following installed:

### Required Software
- ✅ **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- ✅ **Python** (v3.7 or higher) - [Download](https://www.python.org/)
- ✅ **Ganache** (GUI or CLI) - [Download](https://trufflesuite.com/ganache/)

### Check Installations
Run these commands to verify:
```bash
node --version
npm --version
python --version
```

---

## Project Overview

### Architecture
```
┌─────────────────┐
│   Frontend      │  ← User Interface (HTML/JS)
│  (Dashboard)    │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│   Backend       │  ← Node.js + Express + Web3.js
│  (API Server)   │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│   Blockchain    │  ← Ganache (Local Ethereum)
│ (Smart Contract)│
└─────────────────┘
         ↑
         │
┌─────────────────┐
│  IoT Simulator  │  ← Python Script
│   (Sensors)     │
└─────────────────┘
```

### Components
- **Smart Contract** (`contracts/SupplyChain.sol`) - Stores temperature, location, and alert status
- **Backend Server** (`backend/index.js`) - REST API to interact with blockchain
- **IoT Simulator** (`iot/sensor_sim.py`) - Simulates temperature sensors and location tracking
- **Frontend Dashboard** (`standalone.html`) - Real-time visualization

---

## Step-by-Step Setup

### Step 1: Install Node.js Dependencies

Open a terminal in the project root directory:

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

**Expected packages:**
- `express` - Web server framework
- `web3` - Ethereum JavaScript API
- `cors` - Cross-Origin Resource Sharing
- `body-parser` - Parse JSON requests

---

### Step 2: Install Python Dependencies

```bash
pip install requests
```

This library is used by the IoT simulator to send HTTP requests to the backend.

---

### Step 3: Start Ganache Blockchain

#### Option A: Ganache GUI
1. Open Ganache application
2. Click **"Quickstart"** or **"New Workspace"**
3. Ensure the RPC Server is set to: `http://127.0.0.1:7545`
4. Note the first account address and private key (you'll need this for deployment)

#### Option B: Ganache CLI
```bash
ganache-cli -p 7545
```

**Verification:**
- Ganache should show 10 accounts with 100 ETH each
- RPC Server: `http://127.0.0.1:7545`
- Network ID: `5777`

---

### Step 4: Deploy Smart Contract

Navigate to the backend directory and run the deployment script:

```bash
cd backend
node deploy.js
```

**Expected Output:**
```
Deploying contract...
Contract deployed to: 0x152b851B09c56338dcf2Cd028c5eaA790e18bB46
Config saved to: d:\study\pbl\supply_chain_project\backend\config.json
```

**What happens:**
- Compiles the Solidity smart contract
- Deploys it to Ganache blockchain
- Saves the contract address and ABI to `config.json`

> ⚠️ **Important:** If you restart Ganache, you'll need to redeploy the contract!

---

## Running the Application

Now that everything is set up, let's run the application!

### Step 5: Start the Backend Server

Open a terminal in the `backend` directory:

```bash
cd backend
node index.js
```

**Expected Output:**
```
Backend running on http://localhost:3000
Contract initialized at: 0x152b851B09c56338dcf2Cd028c5eaA790e18bB46
```

**What it does:**
- Starts Express server on port 3000
- Connects to Ganache blockchain
- Loads smart contract from `config.json`
- Provides REST API endpoints:
  - `POST /updateTemp` - Update temperature
  - `POST /updateLocation` - Update location
  - `GET /latest` - Get latest data from blockchain

> 💡 **Keep this terminal open!** The server needs to run continuously.

---

### Step 6: Start the IoT Sensor Simulator

Open a **NEW terminal** window and navigate to the `iot` directory:

```bash
cd iot
python sensor_sim.py
```

**Expected Output:**
```
Starting IoT Sensor Simulator (Mock Journey Mode)...
Temperature sent: 20°C
Location sent: Warehouse (Delhi)
Temperature sent: 24°C
Location sent: Transit (Highway NH48)
AI: Temperature anomaly detected — possible spoilage (Temp: 35)
```

**What it does:**
- Simulates a supply chain journey:
  1. Warehouse (Delhi) → Base temp: 18°C
  2. Transit (Highway NH48) → Base temp: 22°C
  3. Distribution Center (Jaipur) → Base temp: 20°C
  4. Transit (Highway NH48) → Base temp: 25°C
  5. Retail Store (Mumbai) → Base temp: 21°C
- Adds random temperature fluctuations (-2 to +5°C)
- 10% chance of anomaly (temperature spike +15°C)
- Sends data to backend every 5 seconds
- AI detection alerts when temp > 30°C

> 💡 **Keep this terminal open too!** The simulator needs to run continuously.

---

### Step 7: Open the Dashboard

You have two options:

#### Option A: Standalone HTML (Recommended)
Simply double-click or open `standalone.html` in your browser.

#### Option B: Original Frontend
Navigate to the `frontend` directory and open `index.html` in your browser.

**Or use a local server:**
```bash
cd frontend
npx http-server .
```
Then open `http://localhost:8080` in your browser.

---

## Using the Dashboard

### Dashboard Features

#### 🌡️ Temperature Monitor
- Displays current temperature in large, gradient text
- Updates every 2 seconds
- Shows temperature in Celsius

#### ✅ Status Monitor
- **Green indicator** = Safe (temp ≤ 30°C)
- **Red blinking indicator** = Alert (temp > 30°C)
- Shows "ALERT: Spoilage Risk!" when temperature is dangerous

#### 📍 Location Tracker
- Shows current location in the supply chain
- Displays as a colorful badge
- Updates as the shipment moves

#### 🕐 Last Update
- Shows timestamp of the last data update
- Formatted in your local timezone

### What You'll See

1. **Initial State:**
   - Temperature: Loading...
   - Status: Safe
   - Location: Loading...

2. **After IoT Simulator Starts:**
   - Temperature updates every 5 seconds
   - Location cycles through the journey
   - Status changes to ALERT when temp > 30°C

3. **Real-time Updates:**
   - Dashboard polls backend every 2 seconds
   - Backend reads from blockchain
   - Blockchain stores immutable records

---

## Complete Workflow

Here's what happens when everything is running:

```
1. IoT Simulator generates data
   ↓
2. Sends POST request to Backend (/updateTemp, /updateLocation)
   ↓
3. Backend creates blockchain transaction
   ↓
4. Smart Contract stores data on Ganache
   ↓
5. Dashboard fetches data from Backend (/latest)
   ↓
6. Backend reads from Smart Contract
   ↓
7. Dashboard displays real-time data
```

---

## Troubleshooting

### Problem: Backend won't start
**Error:** `Cannot find module 'express'`

**Solution:**
```bash
cd backend
npm install
```

---

### Problem: Contract not initialized
**Error:** `Config file not found. Please deploy the contract first.`

**Solution:**
```bash
cd backend
node deploy.js
```

---

### Problem: Connection refused to Ganache
**Error:** `Error: connect ECONNREFUSED 127.0.0.1:7545`

**Solution:**
- Ensure Ganache is running
- Check that Ganache is on port 7545
- Restart Ganache if needed

---

### Problem: Dashboard shows "Connection Error"
**Possible causes:**
1. Backend server not running → Start with `node backend/index.js`
2. Wrong port → Backend should be on port 3000
3. CORS issues → Backend has CORS enabled, check browser console

---

### Problem: IoT Simulator can't send data
**Error:** `Error sending data: Connection refused`

**Solution:**
- Ensure backend is running on port 3000
- Check `BACKEND_URL` in `sensor_sim.py` is `http://localhost:3000`

---

### Problem: Need to restart Ganache
**What to do:**
1. Stop all running processes (Backend, IoT Simulator)
2. Restart Ganache
3. Redeploy contract: `node backend/deploy.js`
4. Restart backend: `node backend/index.js`
5. Restart IoT simulator: `python iot/sensor_sim.py`

---

## Quick Start Checklist

Use this checklist every time you want to run the project:

- [ ] **Ganache** is running on port 7545
- [ ] **Contract deployed** (run `node backend/deploy.js` if needed)
- [ ] **Backend server** running (`node backend/index.js`)
- [ ] **IoT simulator** running (`python iot/sensor_sim.py`)
- [ ] **Dashboard** open in browser (`standalone.html`)

---

## Project Commands Reference

### Deployment
```bash
cd backend
node deploy.js
```

### Start Backend
```bash
cd backend
node index.js
```

### Start IoT Simulator
```bash
cd iot
python sensor_sim.py
```

### Install Dependencies
```bash
# Node.js
npm install
cd backend && npm install

# Python
pip install requests
```

---

## For Viva/Presentation

### Key Points to Explain

1. **Blockchain Integration:**
   - Smart contract stores immutable records
   - Every temperature/location update is a blockchain transaction
   - Data cannot be tampered with once recorded

2. **IoT Simulation:**
   - Simulates real-world sensor data
   - AI anomaly detection (edge computing concept)
   - Sends data to blockchain via backend API

3. **Backend as Oracle:**
   - Acts as a bridge between off-chain (IoT) and on-chain (blockchain)
   - Provides REST API for easy integration
   - Handles transaction signing and gas management

4. **Real-time Dashboard:**
   - Reads directly from blockchain (single source of truth)
   - Updates every 2 seconds
   - Visual alerts for temperature anomalies

---

## Next Steps

- 🔧 Modify temperature thresholds in smart contract
- 📊 Add more sensors (humidity, pressure, etc.)
- 🗺️ Integrate real GPS coordinates
- 📱 Create mobile app frontend
- 🔐 Add authentication and user roles
- 📈 Add historical data visualization

---

**🎉 Congratulations! Your Supply Chain DApp is now running!**

For questions or issues, check the troubleshooting section or review the code comments.
