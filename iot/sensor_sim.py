import requests
import time
import random
import json
from datetime import datetime

import os

# Configuration
BACKEND_URL = os.getenv("BACKEND_URL", "http://localhost:3000")

# Mock Journey Data
MOCK_JOURNEY = [
    {"loc": "Warehouse (Delhi)", "base_temp": 18},
    {"loc": "Transit (Highway NH48)", "base_temp": 22},
    {"loc": "Distribution Center (Jaipur)", "base_temp": 20},
    {"loc": "Transit (Highway NH48)", "base_temp": 25},
    {"loc": "Retail Store (Mumbai)", "base_temp": 21}
]

def generate_data(step):
    # Cycle through the journey
    stage = MOCK_JOURNEY[step % len(MOCK_JOURNEY)]
    
    # Add some random fluctuation to the base temperature
    fluctuation = random.uniform(-2, 5) 
    temp = int(stage["base_temp"] + fluctuation)
    
    # Occasionally spike temperature to simulate failure/anomaly
    if random.random() < 0.1: # 10% chance of anomaly
        temp += 15
        
    return temp, stage["loc"]

def anomaly_detection(temp):
    if temp > 30:
        print(f"\033[91mAI: Temperature anomaly detected — possible spoilage (Temp: {temp})\033[0m")
        return True
    return False

def send_data(temp, location):
    try:
        # Send Temperature
        payload_temp = {"temperature": temp}
        headers = {'Content-Type': 'application/json'}
        response_temp = requests.post(f"{BACKEND_URL}/updateTemp", data=json.dumps(payload_temp), headers=headers)
        
        if response_temp.status_code == 200:
            print(f"Temperature sent: {temp}°C")
        else:
            print(f"Failed to send temperature: {response_temp.text}")

        # Send Location
        payload_loc = {"location": location}
        response_loc = requests.post(f"{BACKEND_URL}/updateLocation", data=json.dumps(payload_loc), headers=headers)
        
        if response_loc.status_code == 200:
            print(f"Location sent: {location}")
        else:
            print(f"Failed to send location: {response_loc.text}")

    except Exception as e:
        print(f"Error sending data: {e}")

def main():
    print("Starting IoT Sensor Simulator (Mock Journey Mode)...")
    step = 0
    while True:
        temp, location = generate_data(step)
        
        # AI Anomaly Detection
        anomaly_detection(temp)
        
        # Send data to blockchain via backend
        send_data(temp, location)
        
        step += 1
        time.sleep(5) # Update every 5 seconds

if __name__ == "__main__":
    main()
