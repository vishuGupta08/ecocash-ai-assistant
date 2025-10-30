#!/bin/bash

# EcoCash AI Assistant Setup Script
# This script sets up all three layers of the application

set -e  # Exit on any error

echo "🚀 Setting up EcoCash AI Assistant..."
echo "=====================================\n"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3 first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Prerequisites check passed\n"

# Setup Layer 1: EcoCash MCP Server
echo "📦 Setting up Layer 1: EcoCash MCP Server..."
cd ecocash-mcp-server
npm install
echo "✅ EcoCash MCP Server dependencies installed\n"
cd ..

# Setup Layer 2: Agno Agent Backend
echo "🤖 Setting up Layer 2: Agno Agent Backend..."
cd agno-agent-backend

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment and install dependencies
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
echo "✅ Agno Agent Backend dependencies installed\n"
cd ..

# Setup Layer 3: Frontend
echo "💬 Setting up Layer 3: Frontend (React UI)..."
cd frontend

# Install all dependencies
npm install

# Create missing config files
echo "📝 Creating Vite config..."
cat > vite.config.ts << EOF
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
})
EOF

echo "📝 Creating PostCSS config..."
cat > postcss.config.js << EOF
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
EOF

echo "📝 Creating CSS file..."
cat > src/index.css << EOF
@tailwind base;
@tailwind components;
@tailwind utilities;
EOF

echo "📝 Creating index.html..."
cat > index.html << EOF
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>EcoCash AI Assistant</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
EOF

echo "📝 Creating TypeScript config..."
cat > tsconfig.json << EOF
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
EOF

cat > tsconfig.node.json << EOF
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
EOF

echo "✅ Frontend dependencies and config files created\n"
cd ..

# Create start script
echo "📝 Creating start script..."
cat > start.sh << 'EOF'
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
echo "🤖 Starting Agno Agent Backend on port 5050..."
cd agno-agent-backend
source venv/bin/activate
python agent.py &
AGENT_PID=$!
cd ..

# Wait a moment for agent to start
sleep 3

# Start Frontend
echo "💬 Starting Frontend on port 5173..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo "\n✅ All services started!"
echo "🌐 Open http://localhost:5173 to use the EcoCash AI Assistant"
echo "Press Ctrl+C to stop all services"

# Wait for all background processes
wait
EOF

chmod +x start.sh

echo "✅ Setup complete!"
echo "\n🎉 EcoCash AI Assistant is ready!"
echo "================================="
echo "To start all services:"
echo "  ./start.sh"
echo ""
echo "Or start services individually:"
echo "  Layer 1 (MCP Server):  cd ecocash-mcp-server && node server.js"
echo "  Layer 2 (Agent):       cd agno-agent-backend && source venv/bin/activate && python agent.py"
echo "  Layer 3 (Frontend):    cd frontend && npm run dev"
echo ""
echo "🌐 After starting, open http://localhost:3000 to use the assistant"
echo ""
echo "⚠️  Important: Make sure to set your OPENAI_API_KEY in agno-agent-backend/.env"
echo "    Example: echo 'OPENAI_API_KEY=your-key-here' > agno-agent-backend/.env"
