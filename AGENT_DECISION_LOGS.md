# 🧠 Agent Decision-Making Logs Guide

## Overview
This guide explains how to interpret the extensive logging that shows the agent's decision-making process.

## Log Categories

### 🧠 Agent Decision Logs
- **`[AGENT DECISION] === NEW USER REQUEST ===`**: Start of new request processing
- **`[AGENT DECISION] User message: 'X'`**: The exact user input being processed
- **`[AGENT DECISION] Analyzing user intent...`**: Agent is analyzing what the user wants
- **`[AGENT DECISION] Detected intents: [X]`**: Keywords/patterns the agent found
- **`[AGENT DECISION] Available tools: [X]`**: All tools the agent can choose from
- **`[AGENT DECISION] X intent detected → Likely to use 'Y' tool`**: Agent's reasoning about tool selection
- **`[AGENT DECISION] Passing to OpenAI model for final decision...`**: Handing over to LLM for final processing
- **`[AGENT DECISION] === REQUEST PROCESSED ===`**: End of decision-making process

### 🛠️ Tool Call Logs
- **`[AGNO TOOL] === TOOL CALL: X ===`**: A specific tool is being called
- **`[AGNO TOOL] X parameter: Y`**: Parameters extracted by the agent
- **`[AGNO TOOL] Agent decided to call this tool because: X`**: Reasoning for tool selection
- **`[AGNO TOOL] Calling MCP server at http://localhost:4000`**: Tool is calling MCP server
- **`[AGNO TOOL] MCP server response: X`**: Response from MCP server

### 💬 Agent Response Logs
The agent is instructed to explain its reasoning in natural language:
- **Intent Analysis**: "I understand you want to [action]. Let me help you with that."
- **Tool Selection**: "I will now call the [tool_name] tool because [reason]."
- **Result Interpretation**: "The [tool_name] tool returned [result], which means [interpretation]."

## Example Flow Analysis

### User says: "Check my balance for 263778123456"

**Step 1: Intent Analysis**
```
🧠 [AGENT DECISION] === NEW USER REQUEST ===
📥 [AGENT DECISION] User message: 'Check my balance for 263778123456'
🔍 [AGENT DECISION] Analyzing user intent...
🎯 [AGENT DECISION] Detected intents: ['balance']
```
*The agent identifies keywords like "check", "balance" to understand intent*

**Step 2: Tool Selection Reasoning**
```
🛠️ [AGENT DECISION] Available tools: ['verify_pin', 'check_balance', 'pay_bill', 'send_money', 'buy_airtime']
💰 [AGENT DECISION] Balance intent detected → Likely to use 'check_balance' tool
🤖 [AGENT DECISION] Passing to OpenAI model for final decision...
```
*The agent maps the detected intent to the most appropriate tool*

**Step 3: Tool Execution**
```
💰 [AGNO TOOL] === TOOL CALL: check_balance ===
📞 [AGNO TOOL] Phone parameter: 263778123456
🤖 [AGNO TOOL] Agent decided to call this tool because: User wants to check wallet balance
📝 [AGNO TOOL] Calling MCP server at http://localhost:4000
```
*The agent extracts the phone number and calls the tool*

**Step 4: MCP Server Processing**
```
💰 [MCP HTTP] check_balance endpoint called
💰 [MCP TOOL] check_balance called with phone: 263778123456
📝 [MCP TOOL] Fetching balance for phone: 263778123456...
✅ [MCP TOOL] Balance retrieved: $45.20 USD
```
*The MCP server processes the actual EcoCash operation*

**Step 5: Response Assembly**
```
✅ [AGNO TOOL] MCP server response: {'balance': '45.20', 'currency': 'USD'}
✅ [AGENT DECISION] Agent processing completed
```
*The agent receives the result and prepares the response*

## Complex Decision Example

### User says: "Help me pay my electricity bill"

**Step 1: Ambiguous Intent Analysis**
```
🧠 [AGENT DECISION] Detected intents: ['payment']
💳 [AGENT DECISION] Payment intent detected → Likely to use 'pay_bill' tool
```
*Agent detects payment intent but realizes missing information*

**Step 2: Parameter Analysis**
```
🤖 [AGENT DECISION] Missing required parameters: phone, biller_code, amount
🤖 [AGENT DECISION] Agent will need to ask user for missing information
```
*Agent realizes it needs more information before calling tools*

**Step 3: Information Gathering**
*Agent will respond asking for phone number, amount, and confirm ZESA as biller*

**Step 4: Follow-up Tool Call** (after user provides info)
```
💳 [AGNO TOOL] === TOOL CALL: pay_bill ===
📞 [AGNO TOOL] Phone parameter: 263778123456
🏢 [AGNO TOOL] Biller code parameter: ZESA
💰 [AGNO TOOL] Amount parameter: $10
🤖 [AGNO TOOL] Agent decided to call this tool because: User wants to pay a bill
```

## What This Shows You

1. **Intent Recognition**: How the agent understands natural language
2. **Tool Mapping**: How intents are mapped to specific tools
3. **Parameter Extraction**: How the agent finds required information
4. **Decision Logic**: The reasoning behind each choice
5. **Error Handling**: What happens when information is missing
6. **Multi-step Flows**: How complex requests are broken down

## Key Benefits

- **Transparency**: See exactly why the agent made each decision
- **Debugging**: Identify where the decision-making might go wrong  
- **Optimization**: Understand which intents/keywords work best
- **Validation**: Confirm the agent is interpreting requests correctly
- **Learning**: Understand how to phrase requests for better results

## Monitoring Tips

1. Watch for **intent detection accuracy** - are the right intents being identified?
2. Check **parameter extraction** - is the agent finding all required information?
3. Monitor **tool selection reasoning** - does the logic make sense?
4. Verify **MCP server integration** - are tools actually calling the server?
5. Observe **error handling** - how does the agent handle missing information?

Now when you interact with the system, you'll see the complete decision-making process from user input to final response!
