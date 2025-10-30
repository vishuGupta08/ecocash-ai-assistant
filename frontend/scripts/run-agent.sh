#!/bin/bash

# Navigate to the agent directory
cd "$(dirname "$0")/../../agno-agent-backend" || exit 1

# Activate the virtual environment
source .venv/bin/activate

# Run the agent
.venv/bin/python agent.py
