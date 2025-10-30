# EcoCash AI Assistant - Logging Guide

## Complete Logging Flow

This guide shows you how to understand the entire flow of the EcoCash AI Assistant using the extensive logging system.

## Logging Levels & Components

### 🚀 System Startup

**1. MCP Server (ecocash-mcp-server/server.js)**
```
🚀 [MCP SERVER] Starting EcoCash MCP Server...
📦 [MCP SERVER] Loading dependencies and creating Express app
✅ [MCP SERVER] Express middleware configured (CORS, JSON parser)
🔧 [MCP SERVER] Creating MCP Server instance...
✅ [MCP SERVER] MCP Server instance created with tools capability
🔧 [MCP SERVER] Registering EcoCash tools...
✅ [MCP SERVER] All EcoCash tools registered successfully
🔧 [MCP SERVER] Creating HTTP transport and connecting...
✅ [MCP SERVER] MCP Server connected to HTTP transport
🚀 [MCP SERVER] EcoCash MCP Server running on port 4000
📡 [MCP SERVER] Ready to handle tool requests from Agno Agent
```

**2. Agno Agent (agno-agent-backend/agent.py)**
```
🚀 [AGNO AGENT] Starting EcoCash AI Assistant Agent...
📦 [AGNO AGENT] Loading environment variables...
✅ [AGNO AGENT] Environment variables loaded
📦 [AGNO AGENT] Importing EcoCash tools...
✅ [AGNO AGENT] All EcoCash tools imported successfully
🤖 [AGNO AGENT] Creating OpenAI GPT-4o-mini model instance...
✅ [AGNO AGENT] OpenAI model created successfully
🔧 [AGNO AGENT] Creating Agent with EcoCash tools...
✅ [AGNO AGENT] Agent created with 5 EcoCash tools
🔧 [AGNO AGENT] Tools available: verify_pin, check_balance, pay_bill, send_money, buy_airtime
🔧 [AGNO AGENT] Creating AGUIApp for CopilotKit integration...
✅ [AGNO AGENT] AGUIApp created successfully
📡 [AGNO AGENT] Agent ready to handle CopilotKit requests
🔧 [AGNO AGENT] Getting FastAPI app instance...
✅ [AGNO AGENT] FastAPI app instance obtained
🚀 [AGNO AGENT] Starting EcoCash Assistant server...
📡 [AGNO AGENT] Server will run on http://localhost:8000
🔗 [AGNO AGENT] Ready to connect with CopilotKit frontend
📝 [AGNO AGENT] Debug mode enabled - extensive logging active
```

**3. Frontend (Next.js)**
```
🚀 [FRONTEND] Loading EcoCash page component...
🔧 [FRONTEND] Initializing EcoCash page state...
✅ [FRONTEND] EcoCash page component mounted
📝 [FRONTEND] Setting up CopilotKit actions and state...
🔧 [FRONTEND] Registering CopilotKit actions...
✅ [FRONTEND] All CopilotKit actions registered successfully
🎨 [FRONTEND] Rendering EcoCash UI...
🚀 [API ROUTE] Loading CopilotKit API route...
📦 [API ROUTE] Setting up CopilotRuntime and Agno integration
🔧 [API ROUTE] Creating ExperimentalEmptyAdapter...
✅ [API ROUTE] Service adapter created
🔧 [API ROUTE] Creating AgnoAgent connection to http://localhost:8000/agui
✅ [API ROUTE] AgnoAgent instance created
🔧 [API ROUTE] Creating CopilotRuntime with EcoCash agent...
✅ [API ROUTE] CopilotRuntime created with ecocash_agent
```

### 💬 User Interaction Flow

**Example: "Check my balance for 263778123456"**

**Step 1: Frontend Action**
```
💰 [FRONTEND ACTION] check_balance called for phone: 263778123456
📝 [FRONTEND ACTION] Fetching wallet balance (mock implementation)
🔍 [FRONTEND ACTION] Processing balance request...
✅ [FRONTEND ACTION] Balance retrieved: $23.50
📤 [FRONTEND ACTION] Returning result: Current balance for 263778123456: $23.50
```

**Step 2: API Route Processing**
```
📨 [API ROUTE] POST request received to /api/copilotkit
🔧 [API ROUTE] Creating request handler...
📡 [API ROUTE] Forwarding request to CopilotRuntime...
✅ [API ROUTE] Request handled successfully
```

**Step 3: Agno Agent Tool Call**
```
💰 [AGNO TOOL] check_balance called for phone: 263778123456
📝 [AGNO TOOL] Balance check request - will be handled by frontend
```

**Step 4: MCP Server Tool Execution**
```
💰 [MCP TOOL] check_balance called with phone: 263778123456
📝 [MCP TOOL] Fetching balance for 263778123456...
🔍 [MCP TOOL] Processing balance request...
✅ [MCP TOOL] Balance check result: $23.50 USD
```

### 🔧 Tool-Specific Logging

**PIN Verification:**
```
🔐 [FRONTEND ACTION] verify_pin called for phone: 263778123456
🔐 [MCP TOOL] verify_pin called with phone: 263778123456, pin: [HIDDEN]
🔐 [AGNO TOOL] verify_pin called for phone: 263778123456
```

**Bill Payment:**
```
💳 [FRONTEND ACTION] pay_bill called - phone: 263778123456, biller: ZESA, amount: 10
💳 [MCP TOOL] pay_bill called with phone: 263778123456, biller: ZESA, amount: 10
💳 [AGNO TOOL] pay_bill called for phone: 263778123456
```

**Money Transfer:**
```
💸 [FRONTEND ACTION] send_money called - from: 263778123456 to: 263771234567, amount: 5
💸 [AGNO TOOL] send_money called - from: 263778123456 to: 263771234567
```

**Airtime Purchase:**
```
📱 [FRONTEND ACTION] buy_airtime called - phone: 263778123456, amount: 2, network: Econet
📱 [AGNO TOOL] buy_airtime called for phone: 263778123456
```

## Debugging Tips

### 🔍 How to Read the Logs

1. **Component Identification**: Each log line starts with an emoji and component tag:
   - 🚀 = Startup/Initialization
   - 📦 = Loading/Setup
   - 🔧 = Configuration
   - ✅ = Success
   - ❌ = Error
   - 📝 = Processing
   - 📡 = Network/Communication
   - 💰 = Balance operations
   - 🔐 = PIN/Security operations
   - 💳 = Bill payments
   - 💸 = Money transfers
   - 📱 = Airtime purchases

2. **Flow Tracking**: Follow the sequence:
   - Frontend Action → API Route → Agno Agent → MCP Server
   - Then response flows back in reverse

3. **Error Debugging**: Look for ❌ symbols and error messages

### 🔧 Troubleshooting Common Issues

**Issue: Frontend not connecting to agent**
- Look for: `🔧 [API ROUTE] Creating AgnoAgent connection to http://localhost:8000/agui`
- Check: Agent is running on port 8000

**Issue: Tools not executing**
- Look for: `✅ [MCP SERVER] All EcoCash tools registered successfully`
- Check: MCP server is running on port 4000

**Issue: No response from GPT**
- Look for: `✅ [AGNO AGENT] OpenAI model created successfully`
- Check: OPENAI_API_KEY is set in `.env`

## Log Locations

- **Terminal 1**: MCP Server logs (port 4000)
- **Terminal 2**: Agno Agent logs (port 8000)
- **Terminal 3**: Frontend logs (port 3000)
- **Browser Console**: Frontend action logs

## Real-Time Monitoring

Use these commands to monitor logs in real-time:

```bash
# Watch all services with the start script
./start.sh

# Or monitor individually:
# Terminal 1: cd ecocash-mcp-server && node server.js
# Terminal 2: cd agno-agent-backend && source venv/bin/activate && python agent.py
# Terminal 3: cd frontend && npm run dev:ui
```

This comprehensive logging system helps you understand exactly how requests flow through the entire EcoCash AI Assistant architecture! 🎯
