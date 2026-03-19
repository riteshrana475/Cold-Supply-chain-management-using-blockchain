# Supply Chain Blockchain Project

This project implements a supply chain monitoring system using Ethereum (local Ganache), Node.js, Python, and a simple Frontend.

## Quick Start (Recommended: Docker)
The easiest way to run the entire system is using Docker Compose. This starts Ganache, the Backend, the Frontend, and the IoT Simulator all at once.

1. **Install Docker Desktop**.
2. **Run the following command** in the project root:
   ```bash
   docker compose up --build
   ```
3. **Open the Dashboard**: Visit `http://localhost:8080/standalone.html` in your browser.

---

## Project Structure

-   `contracts/`: Solidity Smart Contract (`SupplyChain.sol`).
-   `scripts/`: Deployment script (`deploy.js`).
-   `backend/`: Node.js Express server interacting with Blockchain.
-   `iot/`: Python script simulating IoT sensors with AI anomaly detection.
-   `frontend/`: HTML/JS Dashboard.

## Setup & Run Instructions

### 1. Start Ganache
1.  Open Ganache.
2.  Quickstart a workspace.
3.  Ensure the RPC Server is running on `http://127.0.0.1:7545`.

### 2. Install Dependencies
Open a terminal in the project root:
```bash
npm install
cd backend
npm install
cd ..
```

### 3. Deploy Smart Contract
From the project root:
```bash
node scripts/deploy.js
```
*Expected Output*: "Contract deployed to: 0x..." and "Config saved to: ...".

### 4. Start Backend Server
From the project root (or inside `backend/`):
```bash
cd backend
node index.js
```
*Expected Output*: "Backend running on http://localhost:3000" and "Contract initialized at: ...".

### 5. Start IoT Simulator
Open a **new terminal** window/tab:
```bash
python iot/sensor_sim.py
```
*Expected Output*: "Starting IoT Sensor Simulator...", sending temperature/location data, and occasional "AI: Temperature anomaly detected" messages.

### 6. Open Dashboard
1.  Navigate to the `frontend` folder.
2.  Open `index.html` in your browser.
3.  Watch the data update live every 2 seconds.
    -   **Green**: Safe temperature.
    -   **Red**: Alert (Temperature > 30).

## Viva Explanation Points
-   **Smart Contract**: Stores state on the blockchain (immutable ledger).
-   **Backend**: Acts as a bridge (Oracle) between the off-chain world (API) and the on-chain contract.
-   **IoT/AI**: Simulates real-world data and edge computing (AI detection happens *before* sending to blockchain, but we send the raw data to the chain where the contract *also* sets the alert flag for immutability).
-   **Frontend**: Reads directly from the backend (which reads from the blockchain) to show the "single source of truth".
