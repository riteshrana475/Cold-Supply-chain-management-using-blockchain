#!/bin/sh

# Clear any locally copied config.json so we don't use a stale contract address
rm -f config.json

# Wait dynamically for ganache to accept connections
echo "Waiting for ganache..."
while ! nc -z ganache 7545; do
  sleep 2
done

# Always deploy contract since Ganache state is ephemeral
echo "Deploying contract..."
node deploy.js

# Start the backend server
echo "Starting backend..."
node index.js
