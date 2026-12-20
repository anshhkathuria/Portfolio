#!/usr/bin/env bash
# Run the portfolio site locally
# Usage: ./run_portfolio.sh

# Exit on any error
set -e

# Navigate to project root (adjust if this script is moved)
cd "$(dirname "$0")"

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
  echo "Installing dependencies..."
  npm install
fi

# Start the Vite dev server
npm run dev
