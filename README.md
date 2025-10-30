# 🏦 EcoCash AI Assistant

> A full-stack intelligent mobile wallet assistant built with CopilotKit, Agno AI Agent, and Model Context Protocol (MCP)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Python](https://img.shields.io/badge/Python-3.9+-blue.svg)](https://python.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue.svg)](https://www.typescriptlang.org/)

EcoCash AI Assistant is a sophisticated three-layer architecture that demonstrates the power of AI-driven financial services. It combines a modern React frontend with an intelligent Python backend and a secure Node.js MCP server to provide seamless mobile wallet operations.

## 🏗️ Architecture

### 📦 Three-Layer Architecture

1. **🎨 Frontend Layer** (Next.js + CopilotKit)
   - Modern React UI with TailwindCSS
   - CopilotKit integration for AI chat interface
   - Real-time transaction updates
   - Port: 3000

2. **� AI Agent Layer** (Python + Agno)
   - Intelligent request processing with GPT-4o-mini
   - Natural language understanding
   - Decision-making with extensive logging
   - Tool orchestration
   - Port: 8000

3. **� MCP Server Layer** (Node.js + Express)
   - Model Context Protocol implementation
   - Secure API endpoints
   - EcoCash service integration
   - Transaction processing
   - Port: 4000

## ✨ Key Features

- 🔐 **PIN Verification**: Secure authentication for wallet access
- 💰 **Balance Checking**: Real-time wallet balance retrieval
- 💳 **Bill Payments**: ZESA, Water, Internet, and other utility payments
- 💸 **Money Transfers**: Send money between EcoCash wallets
- 📱 **Airtime Purchases**: Buy airtime for all network providers
- 🧠 **Decision Logging**: Extensive logs showing agent's decision-making process
- 🔄 **Three-Layer Flow**: True integration between all architectural layers

## How to Run

### Quick Start (Recommended)
```bash
# One-time setup
./setup.sh

# Start all services
./start.sh

# Stop all services (in another terminal)
./stop.sh
```

### Manual Setup (Alternative)

#### 1. EcoCash MCP Server
```bash
cd ecocash-mcp-server
npm install
node server.js
```
Server runs at http://localhost:4000

#### 2. Agno Agent Backend
```bash
cd agno-agent-backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python agent.py
```
Agent runs at http://localhost:8000

#### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at http://localhost:3000

## 🧠 Agent Decision-Making Logs

This project includes extensive logging to show how the AI agent makes decisions:

### Intent Analysis
- Keywords detection (balance, PIN, payment, transfer, airtime)
- Intent mapping to appropriate tools
- Parameter extraction from user messages

### Tool Selection Process
- Available tools evaluation
- Decision reasoning logs
- Tool call execution tracking

### Complete Flow Visibility
```
User Input → Intent Analysis → Tool Selection → MCP Server Call → Response Assembly
```

### Example Log Output
```
🧠 [AGENT DECISION] === NEW USER REQUEST ===
📥 [AGENT DECISION] User message: 'Check my balance for 263778123456'
🔍 [AGENT DECISION] Analyzing user intent...
🎯 [AGENT DECISION] Detected intents: ['balance']
💰 [AGENT DECISION] Balance intent detected → Likely to use 'check_balance' tool
🛠️ [AGENT DECISION] Available tools: ['verify_pin', 'check_balance', 'pay_bill', 'send_money', 'buy_airtime']
🤖 [AGENT DECISION] Passing to OpenAI model for final decision...
💰 [AGNO TOOL] === TOOL CALL: check_balance ===
📞 [AGNO TOOL] Phone parameter: 263778123456
🤖 [AGNO TOOL] Agent decided to call this tool because: User wants to check wallet balance
📝 [AGNO TOOL] Calling MCP server at http://localhost:4000
✅ [AGNO TOOL] MCP server response: {'balance': '45.20', 'currency': 'USD'}
```

## 📝 Usage Examples

Try these commands in the chat interface:

- **Balance Check**: "Check my balance for 263778123456"
- **PIN Verification**: "Verify PIN 1234 for 263778123456"
- **Bill Payment**: "Pay $10 ZESA bill from 263778123456"
- **Money Transfer**: "Send $5 from 263778123456 to 263771234567"
- **Airtime Purchase**: "Buy $2 Econet airtime for 263778123456"
- **Complex Request**: "Help me pay my electricity bill"

## 🛠️ Development

### Project Structure
```
├── ecocash-mcp-server/     # MCP Server (Node.js)
│   ├── server.js           # Main MCP server with HTTP endpoints
│   ├── package.json        # Dependencies
│   └── README.md          # MCP server documentation
├── agno-agent-backend/     # Agno Agent (Python)
│   ├── agent.py           # Main agent with decision logging
│   ├── ecocash_tools.py   # Tool definitions
│   ├── requirements.txt   # Python dependencies
│   └── venv/             # Virtual environment
├── frontend/              # Next.js Frontend
│   ├── src/app/          # App router pages
│   │   ├── page.tsx      # Main EcoCash UI
│   │   └── api/          # API routes
│   ├── package.json      # Frontend dependencies
│   └── tailwind.config.js # Styling configuration
├── setup.sh              # One-time project setup
├── start.sh              # Start all services
├── stop.sh               # Stop all services
├── AGENT_DECISION_LOGS.md # Decision logging guide
└── LOGGING_GUIDE.md      # Complete logging documentation
```

### Environment Variables
Create `.env` files in each service directory:

**agno-agent-backend/.env**:
```
OPENAI_API_KEY=your_openai_api_key_here
AGNO_API_KEY=your_agno_api_key_here
```

## 📊 Monitoring & Debugging

### Logs to Monitor
1. **Frontend Logs**: Browser console for UI interactions
2. **Agent Logs**: Decision-making process and tool calls
3. **MCP Server Logs**: Tool execution and API responses

### Common Issues
- **Port Conflicts**: Ensure ports 3000, 4000, and 8000 are available
- **API Keys**: Check OpenAI and Agno API keys are set correctly
- **Dependencies**: Run setup script to install all requirements

## 🔧 Technical Details

### MCP Integration
- Uses Model Context Protocol for tool communication
- HTTP endpoints for direct tool access
- Structured JSON responses for consistent data flow

### Agent Capabilities
- Intent recognition using keyword analysis
- Multi-step workflow handling
- Parameter extraction and validation
- Error handling and recovery

### Security Features
- PIN masking in logs
- Secure API communication
- Input validation and sanitization

## 📜 License

This project is open source and available under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For questions or issues:
1. Check the logs using the extensive logging system
2. Review the `AGENT_DECISION_LOGS.md` guide
3. Open an issue on GitHub

#### 3. Frontend (React UI)
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at http://localhost:5173

## Usage
- Open http://localhost:5173 in your browser.
- Chat with the EcoCash assistant: check balance, verify PIN, pay bills.
- The agent will prompt for PIN if needed, confirm actions, and show results.

## Folder Structure
```
ecocash-ai-assistant/
├── ecocash-mcp-server/
│   ├── tools/
│   │   ├── verify_pin.js
│   │   ├── check_balance.js
│   │   └── pay_bill.js
│   ├── server.js
│   └── package.json
├── agno-agent-backend/
│   ├── agent.py
│   ├── requirements.txt
│   └── README.md
└── frontend/
    ├── src/
    │   ├── App.tsx
    │   └── main.tsx
    ├── package.json
    └── tailwind.config.js
```

---

**EcoCash branding:** Green theme (#00a859), minimalistic UI.
**Authentication:** PIN is session-only, never stored.
**MCP responses:** Structured JSON for all tool calls.
