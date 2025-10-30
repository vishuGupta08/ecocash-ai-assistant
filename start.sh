#!/bin/bash

# Start all services for EcoCash AI Assistant

echo "🚀 Starting EcoCash AI Assistant..."
echo "=================================="

# Function to kill all background processes on exit
cleanup() {
    echo "\n🛑 Shutting down all services..."
    kill $(jobs -p) 2>/dev/null || true
    exit 0
}

trap cleanup SIGINT SIGTERM

# Start EcoCash MCP Server
echo "📦 Starting EcoCash MCP Server on port 4000..."
cd ecocash-mcp-server
node server.js &
MCP_PID=$!
cd ..

# Wait a moment for MCP server to start
sleep 2

# Start Agno Agent Backend
echo "🤖 Starting Agno Agent Backend on port 8000..."
cd agno-agent-backend
source venv/bin/activate
python agent.py &
AGENT_PID=$!
cd ..

# Wait a moment for agent to start
sleep 3

# Start Frontend
echo "💬 Starting Frontend on port 3000..."
cd frontend
npm run dev:ui &
FRONTEND_PID=$!
cd ..

echo "\n✅ All services started!"
echo "=================================="
echo "🌐 Open http://localhost:3000 to use the EcoCash AI Assistant"
echo "🤖 Agno Agent: http://localhost:8000"
echo "📦 MCP Server:  http://localhost:4000"
echo "=================================="
echo "📝 Complete Flow:"
echo "1. 🎯 User asks EcoCash question in frontend"
echo "2. 📡 Frontend sends request via CopilotKit API"
echo "3. 🤖 Agno Agent processes with GPT-4o-mini"
echo "4. 🔧 Agent calls appropriate EcoCash tool"
echo "5. 📦 Tool request forwarded to MCP Server"
echo "6. ✅ Response flows back through the chain"
echo "=================================="
echo "🎯 Try asking: 'Check my balance for 263778123456'"
echo "Press Ctrl+C to stop all services"

# Wait for all background processes
wait
