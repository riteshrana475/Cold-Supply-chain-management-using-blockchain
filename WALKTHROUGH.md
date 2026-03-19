# Supply Chain IoT Sensor Walkthrough

## Overview
The IoT Sensor Simulator has been updated to generate realistic mock data representing a supply chain journey (Warehouse -> Transit -> Distribution Center -> Retail Store). It also simulates temperature fluctuations and occasional anomalies.

## Prerequisites
- **Ganache**: Running on port 7545.
- **Node.js**: Installed.
- **Python**: Installed with `requests` library (`pip install requests`).
- **Browser**: With MetaMask extension (optional, for direct contract interaction, but frontend uses local provider).

## Steps to Run

### 1. Start Ganache
Open Ganache and ensure it is running on `http://127.0.0.1:7545`.

### 2. Deploy Smart Contract (if not already done)
If you haven't deployed the contract recently:
```bash
cd backend
node deploy.js
```
*Note: Ensure `deploy.js` exists and is configured correctly. If not, you may need to use Truffle or a similar tool as per your project setup.*

### 3. Start the Backend
```bash
cd backend
node index.js
```
Expected output: `Backend running on http://localhost:3000`

### 4. Start the Frontend
Open `frontend/index.html` in your browser. You can simply drag and drop the file into a browser tab, or use a simple HTTP server:
```bash
# In frontend directory
npx http-server .
```

### 5. Run the IoT Sensor Simulator
Open a new terminal and run:
```bash
cd iot
python sensor_sim.py
```
**What to expect:**
- The script will print the simulated location and temperature.
- It will cycle through: Warehouse -> Transit -> Distribution Center -> Transit -> Retail Store.
- You will see "AI: Temperature anomaly detected" messages if the temperature exceeds 30°C.

### 6. Observe the Dashboard
- The frontend dashboard will update every 2 seconds.
- You should see the **Temperature**, **Status** (Safe/Alert), and **Location** updating in real-time as the Python script sends data.

## Troubleshooting
- **Backend Connection Error**: Ensure the backend is running on port 3000.
- **Contract Error**: Ensure `backend/config.json` exists and contains the correct contract address and ABI.
