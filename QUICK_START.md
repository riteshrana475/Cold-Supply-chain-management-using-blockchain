# 🚀 Quick Start Guide - 3 Simple Steps

## Before You Start
Make sure you have:
- ✅ Ganache running on port 7545
- ✅ Node.js installed
- ✅ Python installed with `requests` library

---

## Method 1: Automatic Start (Windows)

Just double-click **`start.bat`** - it will open two terminal windows automatically!

---

## Method 2: Manual Start

### Step 1: Start Ganache
Open Ganache application and ensure it's running on `http://127.0.0.1:7545`

### Step 2: Deploy Contract (First time only, or after Ganache restart)
```bash
cd backend
node deploy.js
```

### Step 3: Start Backend Server
Open a terminal:
```bash
cd backend
node index.js
```

**Expected output:**
```
Backend running on http://localhost:3000
Contract initialized at: 0x...
```

✅ **Leave this terminal open!**

### Step 4: Start IoT Simulator
Open a **NEW** terminal:
```bash
cd iot
python sensor_sim.py
```

**Expected output:**
```
Starting IoT Sensor Simulator (Mock Journey Mode)...
Temperature sent: 20°C
Location sent: Warehouse (Delhi)
```

✅ **Leave this terminal open too!**

### Step 5: Open Dashboard
Double-click **`standalone.html`** or drag it into your browser.

---

## ✅ Success Checklist

You should see:
- ✅ Backend terminal showing "Backend running on http://localhost:3000"
- ✅ IoT terminal showing temperature and location updates
- ✅ Dashboard showing real-time data (no connection error)
- ✅ Temperature updating every 2 seconds
- ✅ Green or red status indicator

---

## ⚠️ Troubleshooting

### "Connection Error" on Dashboard
**Problem:** Backend not running

**Solution:**
```bash
cd backend
node index.js
```

### "Config file not found"
**Problem:** Contract not deployed

**Solution:**
```bash
cd backend
node deploy.js
```

### "Cannot find module 'express'"
**Problem:** Dependencies not installed

**Solution:**
```bash
cd backend
npm install
```

---

## 🎯 That's It!

Once all three components are running:
1. ✅ Ganache (blockchain)
2. ✅ Backend (API server)
3. ✅ IoT Simulator (data generator)

Your dashboard will show live data! 🎉
