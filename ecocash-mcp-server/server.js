import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";

console.log("🚀 [MCP SERVER] Starting EcoCash MCP Server...");
console.log("📦 [MCP SERVER] Loading dependencies and creating Express app");

const app = express();
app.use(cors());
app.use(bodyParser.json());

console.log("✅ [MCP SERVER] Express middleware configured (CORS, JSON parser)");

// Create MCP server
console.log("🔧 [MCP SERVER] Creating MCP Server instance...");
const mcpServer = new McpServer({
  name: "ecocash-mcp-server",
  version: "1.0.0"
}, {
  capabilities: {
    tools: {}
  }
});
console.log("✅ [MCP SERVER] MCP Server instance created with tools capability");

// Register EcoCash tools
console.log("🔧 [MCP SERVER] Registering EcoCash tools...");

mcpServer.registerTool("verify_pin", {
  description: "Verify EcoCash PIN for a phone number",
  inputSchema: {
    phone: z.string().describe("Phone number"),
    pin: z.string().describe("PIN code")
  }
}, async ({ phone, pin }) => {
  console.log(`🔐 [MCP TOOL] verify_pin called with phone: ${phone}, pin: [HIDDEN]`);
  console.log(`📝 [MCP TOOL] Simulating PIN verification for ${phone}...`);
  // Simulate EcoCash API call
  console.log(`🔍 [MCP TOOL] Processing PIN verification...`);
  const verified = pin === "1234"; // mock logic
  const result = {
    verified,
    message: verified ? "PIN verified successfully" : "Invalid PIN"
  };
  console.log(`✅ [MCP TOOL] PIN verification result: ${result.message}`);
  return {
    content: [{
      type: "text",
      text: JSON.stringify(result)
    }]
  };
});

mcpServer.registerTool("check_balance", {
  description: "Check EcoCash wallet balance for a phone number",
  inputSchema: {
    phone: z.string().describe("Phone number")
  }
}, async ({ phone }) => {
  console.log(`💰 [MCP TOOL] check_balance called with phone: ${phone}`);
  console.log(`📝 [MCP TOOL] Fetching balance for ${phone}...`);
  // Simulate EcoCash API call
  console.log(`🔍 [MCP TOOL] Processing balance request...`);
  const result = {
    balance: "23.50",
    currency: "USD",
    message: "Balance retrieved successfully"
  };
  console.log(`✅ [MCP TOOL] Balance check result: $${result.balance} ${result.currency}`);
  return {
    content: [{
      type: "text",
      text: JSON.stringify(result)
    }]
  };
});

mcpServer.registerTool("pay_bill", {
  description: "Pay a bill using EcoCash wallet",
  inputSchema: {
    phone: z.string().describe("Phone number"),
    billerCode: z.string().describe("Biller code"),
    amount: z.string().describe("Amount to pay")
  }
}, async ({ phone, billerCode, amount }) => {
  console.log(`💳 [MCP TOOL] pay_bill called with phone: ${phone}, biller: ${billerCode}, amount: ${amount}`);
  console.log(`📝 [MCP TOOL] Processing bill payment...`);
  // Simulate EcoCash API call
  console.log(`🔍 [MCP TOOL] Processing payment transaction...`);
  const result = {
    status: "SUCCESS",
    message: `Successfully paid ${amount} to biller ${billerCode}`,
    txnId: Math.random().toString(36).substring(2, 10),
    timestamp: new Date().toISOString()
  };
  console.log(`✅ [MCP TOOL] Payment successful - TxnID: ${result.txnId}`);
  return {
    content: [{
      type: "text",
      text: JSON.stringify(result)
    }]
  };
});

console.log("✅ [MCP SERVER] All EcoCash tools registered successfully");

// Add HTTP endpoints for direct tool calls from Agno Agent
console.log("🔧 [MCP SERVER] Setting up HTTP endpoints for tool calls...");

app.post('/tools/verify_pin', async (req, res) => {
  console.log(`🔐 [MCP HTTP] verify_pin endpoint called`);
  const { phone, pin } = req.body;
  
  console.log(`🔐 [MCP TOOL] verify_pin called with phone: ${phone}, pin: [HIDDEN]`);
  console.log(`📝 [MCP TOOL] Simulating PIN verification for ${phone}...`);
  
  const verified = pin === "1234";
  const result = {
    verified,
    message: verified ? "PIN verified successfully" : "Invalid PIN"
  };
  
  console.log(`✅ [MCP TOOL] PIN verification result: ${result.message}`);
  res.json(result);
});

app.post('/tools/check_balance', async (req, res) => {
  console.log(`💰 [MCP HTTP] check_balance endpoint called`);
  const { phone } = req.body;
  
  console.log(`💰 [MCP TOOL] check_balance called with phone: ${phone}`);
  console.log(`📝 [MCP TOOL] Fetching balance for ${phone}...`);
  
  const result = {
    balance: "23.50",
    currency: "USD",
    message: "Balance retrieved successfully"
  };
  
  console.log(`✅ [MCP TOOL] Balance check result: $${result.balance} ${result.currency}`);
  res.json(result);
});

app.post('/tools/pay_bill', async (req, res) => {
  console.log(`💳 [MCP HTTP] pay_bill endpoint called`);
  const { phone, billerCode, amount } = req.body;
  
  console.log(`💳 [MCP TOOL] pay_bill called with phone: ${phone}, biller: ${billerCode}, amount: ${amount}`);
  console.log(`📝 [MCP TOOL] Processing bill payment...`);
  
  const result = {
    status: "SUCCESS",
    message: `Successfully paid ${amount} to biller ${billerCode}`,
    txnId: Math.random().toString(36).substring(2, 10),
    timestamp: new Date().toISOString()
  };
  
  console.log(`✅ [MCP TOOL] Payment successful - TxnID: ${result.txnId}`);
  res.json(result);
});

// Add manifest endpoint to expose available tools
app.get('/manifest', (req, res) => {
  console.log(`📋 [MCP HTTP] Manifest endpoint called`);
  
  const manifest = {
    name: "ecocash-mcp-server",
    version: "1.0.0",
    description: "EcoCash mobile wallet operations server with MCP protocol support",
    capabilities: {
      tools: true,
      resources: false,
      prompts: false
    },
    tools: [
      {
        name: "verify_pin",
        description: "Verify EcoCash PIN for a phone number",
        inputSchema: {
          type: "object",
          properties: {
            phone: {
              type: "string",
              description: "Phone number"
            },
            pin: {
              type: "string", 
              description: "PIN code"
            }
          },
          required: ["phone", "pin"]
        }
      },
      {
        name: "check_balance",
        description: "Check EcoCash wallet balance for a phone number",
        inputSchema: {
          type: "object",
          properties: {
            phone: {
              type: "string",
              description: "Phone number"
            }
          },
          required: ["phone"]
        }
      },
      {
        name: "pay_bill",
        description: "Pay a bill using EcoCash wallet",
        inputSchema: {
          type: "object",
          properties: {
            phone: {
              type: "string",
              description: "Phone number"
            },
            billerCode: {
              type: "string",
              description: "Biller code"
            },
            amount: {
              type: "string",
              description: "Amount to pay"
            }
          },
          required: ["phone", "billerCode", "amount"]
        }
      }
    ]
  };
  
  console.log(`✅ [MCP HTTP] Manifest served with ${manifest.tools.length} tools`);
  res.json(manifest);
});

// Add tools list endpoint
app.get('/tools', (req, res) => {
  console.log(`🛠️ [MCP HTTP] Tools list endpoint called`);
  
  const tools = [
    "verify_pin",
    "check_balance", 
    "pay_bill"
  ];
  
  console.log(`✅ [MCP HTTP] Tools list served: ${tools.join(', ')}`);
  res.json({ tools });
});

console.log("✅ [MCP SERVER] HTTP endpoints registered successfully");
console.log("📋 [MCP SERVER] Manifest available at: http://localhost:4000/manifest");
console.log("🛠️ [MCP SERVER] Tools list available at: http://localhost:4000/tools");

// Create HTTP transport and connect
console.log("🔧 [MCP SERVER] Creating HTTP transport and connecting...");
const transport = new StreamableHTTPServerTransport(app);
await mcpServer.connect(transport);
console.log("✅ [MCP SERVER] MCP Server connected to HTTP transport");

app.listen(4000, () => {
  console.log("🚀 [MCP SERVER] EcoCash MCP Server running on port 4000");
  console.log("📡 [MCP SERVER] Ready to handle tool requests from Agno Agent");
  console.log("📋 Available tools: verify_pin, check_balance, pay_bill");
});
