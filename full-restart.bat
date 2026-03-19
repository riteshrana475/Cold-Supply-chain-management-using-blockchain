@echo off
echo ========================================
echo  Supply Chain DApp - Full Restart
echo ========================================
echo.

echo Step 1: Killing all existing processes...
taskkill /F /IM node.exe 2>nul
taskkill /F /IM python.exe 2>nul
timeout /t 2 >nul

echo.
echo Step 2: Starting Ganache...
start cmd /k "node node_modules\ganache\dist\node\cli.js --port 7545 --networkId 5777 --deterministic"
echo Waiting for Ganache to start...
timeout /t 5 >nul

echo.
echo Step 3: Deploying Smart Contract...
cd backend
call node deploy.js
if errorlevel 1 (
    echo ERROR: Contract deployment failed!
    pause
    exit /b 1
)

echo.
echo Step 4: Initializing Contract...
call node init-contract.js
if errorlevel 1 (
    echo ERROR: Contract initialization failed!
    pause
    exit /b 1
)

echo.
echo Step 5: Starting Backend Server...
start cmd /k "node index.js"
timeout /t 3 >nul

echo.
echo Step 6: Starting IoT Simulator...
cd ..\iot
start cmd /k "python sensor_sim.py"

echo.
echo ========================================
echo  All services started successfully!
echo ========================================
echo.
echo Now open standalone.html in your browser
echo.
pause
