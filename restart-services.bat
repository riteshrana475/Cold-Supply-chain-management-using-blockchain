@echo off
echo ========================================
echo  Supply Chain DApp - Complete Restart
echo ========================================
echo.

echo Killing existing Node and Python processes...
taskkill /F /IM node.exe 2>nul
taskkill /F /IM python.exe 2>nul
timeout /t 2 >nul

echo.
echo Step 1: Starting Backend Server...
cd backend
start cmd /k "node index.js"
echo Backend server starting in new window...
echo.

timeout /t 3 >nul

echo Step 2: Starting IoT Simulator...
cd ..\iot
start cmd /k "python sensor_sim.py"
echo IoT Simulator starting in new window...
echo.

echo ========================================
echo  Services restarted!
echo ========================================
echo.
echo Now refresh your browser at standalone.html
echo.
pause
