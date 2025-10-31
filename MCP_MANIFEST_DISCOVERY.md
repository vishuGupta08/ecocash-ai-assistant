# 🔍 MCP Manifest Discovery Flow

## Overview

Your Agno agent now **automatically discovers** available tools from the MCP server manifest instead of using hardcoded endpoints!

## 🚀 New Architecture Flow

```mermaid
sequenceDiagram
    participant A as Agno Agent
    participant M as MCP Client
    participant S as MCP Server
    
    Note over A,S: 1. Tool Discovery Phase (Startup)
    A->>M: Initialize MCP Client
    M->>S: GET /manifest
    S->>M: Manifest JSON (tools, schemas)
    M->>A: Tools discovered and cached
    
    Note over A,S: 2. Runtime Tool Execution
    A->>M: call_tool("verify_pin", params)
    M->>M: Validate params against schema
    M->>S: POST /tools/verify_pin
    S->>M: Tool result
    M->>A: Validated result
```

## 📋 Manifest Structure

Your MCP server now publishes this manifest at `GET /manifest`:

```json
{
  "name": "ecocash-mcp-server",
  "version": "1.0.0",
  "description": "EcoCash mobile wallet operations server with MCP protocol support",
  "capabilities": {
    "tools": true,
    "resources": false,
    "prompts": false
  },
  "tools": [
    {
      "name": "verify_pin",
      "description": "Verify EcoCash PIN for a phone number",
      "inputSchema": {
        "type": "object",
        "properties": {
          "phone": {"type": "string", "description": "Phone number"},
          "pin": {"type": "string", "description": "PIN code"}
        },
        "required": ["phone", "pin"]
      }
    }
    // ... other tools
  ]
}
```

## 🔧 How It Works

### 1. **Startup Discovery**
```python
# In ecocash_tools.py
from mcp_client import mcp_client

# This happens when tools are imported:
manifest = mcp_client.discover_tools()
logger.info(f"📋 Server: {manifest['name']} v{manifest['version']}")
logger.info(f"🛠️ Available tools: {mcp_client.list_available_tools()}")
```

### 2. **Parameter Validation**
```python
# MCP client validates parameters against manifest schema
result = mcp_client.call_tool("verify_pin", {
    "phone": phone,
    "pin": pin
})
```

### 3. **Tool Execution**
```python
# MCP client calls the appropriate endpoint
endpoint = f"{base_url}/tools/{tool_name}"
response = requests.post(endpoint, json=parameters)
```

## 🎯 Benefits

### ✅ **Dynamic Discovery**
- No hardcoded endpoints
- Tools discovered at runtime
- Easy to add new tools

### ✅ **Parameter Validation**
- Schema validation before tool calls
- Better error messages
- Type safety

### ✅ **Centralized Tool Management**
- Single source of truth (manifest)
- Version compatibility checking
- Capability negotiation

### ✅ **Better Logging**
```
🔍 [MCP CLIENT] Discovering tools from http://localhost:4000/manifest
📋 [MCP CLIENT] Manifest received: ecocash-mcp-server v1.0.0
🛠️ [MCP CLIENT] Found 3 tools:
  • verify_pin: Verify EcoCash PIN for a phone number
  • check_balance: Check EcoCash wallet balance for a phone number
  • pay_bill: Pay a bill using EcoCash wallet
🔧 [MCP CLIENT] Calling tool: verify_pin
📝 [MCP CLIENT] Parameters: {'phone': '263778123456', 'pin': '****'}
📡 [MCP CLIENT] Calling endpoint: http://localhost:4000/tools/verify_pin
✅ [MCP CLIENT] Tool call successful
```

## 🚨 Error Handling

### Missing Tools
```python
# If tool doesn't exist in manifest:
ValueError: Tool 'unknown_tool' not found. Available tools: ['verify_pin', 'check_balance', 'pay_bill']
```

### Parameter Validation
```python
# If required parameters missing:
ValueError: Missing required parameters for verify_pin: {'pin'}
```

### Server Connection
```python
# If MCP server unavailable:
logger.error("❌ [TOOLS INIT] Failed to initialize MCP client: Connection refused")
logger.error("⚠️ [TOOLS INIT] Tools will use fallback direct HTTP calls")
```

## 🔄 Migration Summary

### Before (Direct HTTP)
```python
response = requests.post("http://localhost:4000/tools/verify_pin", json={
    "phone": phone,
    "pin": pin
})
```

### After (Manifest Discovery)
```python
# Tools automatically discovered from manifest
result = mcp_client.call_tool("verify_pin", {
    "phone": phone,
    "pin": pin
})
```

## 🧪 Testing the New Flow

1. **Start your system**:
   ```bash
   ./start.sh
   ```

2. **Check manifest**:
   ```bash
   curl http://localhost:4000/manifest | jq .
   ```

3. **Watch the logs** - you'll see:
   - `🔍 [TOOLS INIT] Initializing MCP client and discovering tools...`
   - `📋 [TOOLS INIT] Server: ecocash-mcp-server v1.0.0`
   - `🛠️ [TOOLS INIT] Available tools: ['verify_pin', 'check_balance', 'pay_bill']`

4. **Use the assistant** - tool calls now use manifest discovery!

## 🎉 Result

Your Agno agent now **automatically discovers** tools from the MCP server manifest, providing:
- ✅ True MCP protocol compliance  
- ✅ Dynamic tool discovery
- ✅ Parameter validation
- ✅ Better error handling
- ✅ Extensible architecture

No more hardcoded endpoints! 🚀
