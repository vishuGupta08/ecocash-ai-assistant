#!/bin/bash

# EcoCash AI Assistant Stop Script
# This script stops all running services

echo "🛑 Stopping EcoCash AI Assistant services..."

# Kill processes by port
echo "📦 Stopping MCP Server (port 4000)..."
lsof -ti:4000 | xargs -r kill -9 2>/dev/null || echo "   No MCP server running on port 4000"

echo "🤖 Stopping Agno Agent (port 5050)..."
lsof -ti:5050 | xargs -r kill -9 2>/dev/null || echo "   No Agno agent running on port 5050"

echo "💬 Stopping Frontend (port 5173)..."
lsof -ti:5173 | xargs -r kill -9 2>/dev/null || echo "   No frontend running on port 5173"

# Also kill by process name as backup
pkill -f "node server.js" 2>/dev/null || true
pkill -f "python agent.py" 2>/dev/null || true
pkill -f "npm run dev" 2>/dev/null || true
pkill -f "vite" 2>/dev/null || true

echo "✅ All EcoCash AI Assistant services stopped"
