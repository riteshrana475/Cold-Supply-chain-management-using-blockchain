# Dockerization Plan for Supply Chain DApp

This plan outlines the steps and code changes required to run the Cold Supply Chain Management project using Docker and Docker Compose.

## Code Changes Required
Currently, several services have hardcoded URLs that assume all components are running on `localhost`. Inside a Docker Compose network, services communicate using their container names (e.g., `ganache:7545`, `backend:3000`).

### [Backend Component]
We need to update the Ganache connection string to read from an environment variable, falling back to localhost.

#### [MODIFY] backend/index.js
- Replace `const web3 = new Web3('http://127.0.0.1:7545');` with `const ganacheUrl = process.env.GANACHE_URL || 'http://127.0.0.1:7545'; const web3 = new Web3(ganacheUrl);`

#### [MODIFY] backend/deploy.js
- Apply the same change as in [index.js](file:///d:/Entertainment/Cold-Supply-chain-management-using-blockchain-main/backend/index.js).

### [IoT Component]
We need to update the backend URL to read from an environment variable.

#### [MODIFY] iot/sensor_sim.py
- Replace `BACKEND_URL = "http://localhost:3000"` with `import os; BACKEND_URL = os.getenv("BACKEND_URL", "http://localhost:3000")`

### [Frontend Component]
The frontend [standalone.html](file:///d:/Entertainment/Cold-Supply-chain-management-using-blockchain-main/standalone.html) assumes `BACKEND_URL = 'http://localhost:3000'`. Since the frontend runs in the user's *browser*, `localhost` correctly resolves to the host machine. We simply need to ensure the backend maps port 3000 to the host. No changes are required in [standalone.html](file:///d:/Entertainment/Cold-Supply-chain-management-using-blockchain-main/standalone.html) itself.

## New Files
We will create structured Dockerfiles and a `docker-compose.yml` to orchestrate everything.

### [Docker Components]
#### [NEW] backend/Dockerfile
- Base image: `node:18-alpine`
- Installs dependencies.
- Runs a simple script that first executes `node deploy.js` (to deploy the contract and generate [config.json](file:///d:/Entertainment/Cold-Supply-chain-management-using-blockchain-main/backend/config.json)), then starts the server `node index.js`.

#### [NEW] iot/Dockerfile
- Base image: `python:3.9-slim`
- Installs `requests` and repeatedly runs [sensor_sim.py](file:///d:/Entertainment/Cold-Supply-chain-management-using-blockchain-main/iot/sensor_sim.py).

#### [NEW] frontend/Dockerfile
- Base image: `nginx:alpine`
- Copies [standalone.html](file:///d:/Entertainment/Cold-Supply-chain-management-using-blockchain-main/standalone.html) to the standard nginx HTML directory to serve it.

#### [NEW] docker-compose.yml
Creates four services:
- **`ganache`**: Uses `trufflesuite/ganache-cli` running on port 7545. Mapped to host port 7545.
- **`backend`**: Builds from `./backend`, depends on `ganache`. Exposes port 3000. Uses `GANACHE_URL="http://ganache:7545"`.
- **`iot`**: Builds from `./iot`, depends on `backend`. Uses `BACKEND_URL="http://backend:3000"`.
- **`frontend`**: Builds from `./frontend` (serving [standalone.html](file:///d:/Entertainment/Cold-Supply-chain-management-using-blockchain-main/standalone.html)). Exposes port 8080.

## Verification Plan

### Automated Tests
Currently, there are no existing automated tests to run. We will rely on manual verification by bringing up the Docker environment and checking logs.

1. Ensure no processes are running locally on ports 7545, 3000, 8080.
2. Run `docker-compose up -d --build` from the root directory.
3. Use `docker-compose logs backend` to ensure it connects and deploys. 
4. Use `docker-compose logs iot` to verify it is sending simulated data.

### Manual Verification
1. Open the browser and go to `http://localhost:8080/standalone.html`.
2. Observe the dashboard connecting.
3. Ensure the simulator sends data and the dashboard updates every 5 seconds.
