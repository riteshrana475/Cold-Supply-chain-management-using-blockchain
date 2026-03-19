@echo off
echo ========================================
echo  Supply Chain DApp - Quick Start
echo ========================================
echo.

echo Step 1: Checking if Ganache is running...
echo Please ensure Ganache is running on http://127.0.0.1:7545
echo.

echo Step 2: Starting Backend Server...
echo.
cd backend
start cmd /k "node index.js"
echo Backend server starting in new window...
echo.

timeout /t 3

echo Step 3: Starting IoT Simulator...
echo.
cd ..\iot
start cmd /k "python sensor_sim.py"
echo IoT Simulator starting in new window...
echo.

echo ========================================
echo  All services started!
echo ========================================
echo.
echo Now open standalone.html in your browser
echo.
pause
