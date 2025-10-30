"""EcoCash AI Assistant Agent

This agent helps users manage their EcoCash wallet with features like:
- Balance checks
- PIN verification
- Bill payments
- Money transfers
- Airtime purchases
"""

import logging
import dotenv
from agno.agent.agent import Agent
from agno.app.agui.app import AGUIApp
from agno.models.openai import OpenAIChat
from ecocash_tools import (
    verify_pin,
    check_balance, 
    pay_bill,
    send_money,
    buy_airtime
)

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

print("🚀 [AGNO AGENT] Starting EcoCash AI Assistant Agent...")
print("📦 [AGNO AGENT] Loading environment variables...")
dotenv.load_dotenv()
print("✅ [AGNO AGENT] Environment variables loaded")

print("📦 [AGNO AGENT] Importing EcoCash tools...")
print("✅ [AGNO AGENT] All EcoCash tools imported successfully")

print("🤖 [AGNO AGENT] Creating OpenAI GPT-4o-mini model instance...")
model = OpenAIChat(
    id="gpt-4o-mini",
    temperature=0.1,  # Lower temperature for more consistent decision-making
)
print("✅ [AGNO AGENT] OpenAI model created successfully")

print("🔧 [AGNO AGENT] Creating Agent with EcoCash tools...")
agent = Agent(
    model=model,
    tools=[
        # EcoCash wallet tools - handled in the frontend Next.js app
        verify_pin,
        check_balance,
        pay_bill,
        send_money,
        buy_airtime,
    ],
    description="You are an EcoCash assistant that helps users manage their mobile wallet. You can check balances, verify PINs, pay bills, send money, and buy airtime.",
    instructions=[
        "You are a helpful EcoCash mobile wallet assistant.",
        "Always ask for phone numbers when needed for wallet operations.",
        "For sensitive operations like payments, always ask for PIN verification first.",
        "Be security-conscious - never store or log PINs or sensitive information.",
        "Provide clear confirmations after successful operations.",
        "If a user wants to pay bills, guide them through the process step by step.",
        "Format your responses in a friendly, conversational manner.",
        "Always confirm transaction details before executing payments.",
        "Keep responses concise and focused on helping with EcoCash operations.",
    ],
)
print("✅ [AGNO AGENT] Agent created with 5 EcoCash tools")
print("🔧 [AGNO AGENT] Tools available: verify_pin, check_balance, pay_bill, send_money, buy_airtime")

# Add custom middleware to log agent decision-making
class DecisionLoggingAgent(Agent):
    def run(self, message: str = "", **kwargs):
        logger.info(f"🧠 [AGENT DECISION] === NEW USER REQUEST ===")
        logger.info(f"📥 [AGENT DECISION] User message: '{message}'")
        logger.info(f"🔍 [AGENT DECISION] Analyzing user intent...")
        
        # Extract intent keywords for analysis
        message_lower = message.lower()
        intent_keywords = {
            'balance': ['balance', 'check', 'money', 'how much'],
            'pin': ['pin', 'verify', 'authenticate', 'login'],
            'payment': ['pay', 'bill', 'zesa', 'water', 'electricity'],
            'transfer': ['send', 'transfer', 'give'],
            'airtime': ['airtime', 'recharge', 'top up', 'credit']
        }
        
        detected_intents = []
        for intent, keywords in intent_keywords.items():
            if any(keyword in message_lower for keyword in keywords):
                detected_intents.append(intent)
        
        logger.info(f"🎯 [AGENT DECISION] Detected intents: {detected_intents if detected_intents else 'No specific intent detected'}")
        
        # Log available tools
        tool_names = [tool.name for tool in self.tools]
        logger.info(f"�️ [AGENT DECISION] Available tools: {tool_names}")
        
        # Log decision reasoning
        if 'balance' in detected_intents:
            logger.info(f"💰 [AGENT DECISION] Balance intent detected → Likely to use 'check_balance' tool")
        if 'pin' in detected_intents:
            logger.info(f"🔐 [AGENT DECISION] PIN intent detected → Likely to use 'verify_pin' tool")
        if 'payment' in detected_intents:
            logger.info(f"💳 [AGENT DECISION] Payment intent detected → Likely to use 'pay_bill' tool")
        if 'transfer' in detected_intents:
            logger.info(f"💸 [AGENT DECISION] Transfer intent detected → Likely to use 'send_money' tool")
        if 'airtime' in detected_intents:
            logger.info(f"📱 [AGENT DECISION] Airtime intent detected → Likely to use 'buy_airtime' tool")
        
        logger.info(f"🤖 [AGENT DECISION] Passing to OpenAI model for final decision...")
        
        # Call the original run method
        result = super().run(message, **kwargs)
        
        logger.info(f"✅ [AGENT DECISION] Agent processing completed")
        logger.info(f"📤 [AGENT DECISION] === REQUEST PROCESSED ===")
        
        return result

# Replace the original agent with our logging-enhanced version
print("🔧 [AGNO AGENT] Creating Decision-Logging Agent...")
enhanced_agent = DecisionLoggingAgent(
    model=model,
    tools=agent.tools,
    description=agent.description,
    instructions=agent.instructions,
)

print("�🔧 [AGNO AGENT] Creating AGUIApp for CopilotKit integration...")
agui_app = AGUIApp(
    agent=enhanced_agent,
    name="EcoCash Assistant",
    app_id="ecocash_assistant",
    description="Your EcoCash mobile wallet assistant - check balances, pay bills, send money, and buy airtime.",
)
print("✅ [AGNO AGENT] AGUIApp created successfully")
print("📡 [AGNO AGENT] Agent ready to handle CopilotKit requests with decision logging")

print("🔧 [AGNO AGENT] Getting FastAPI app instance...")
app = agui_app.get_app()
print("✅ [AGNO AGENT] FastAPI app instance obtained")

if __name__ == "__main__":
    print("🚀 [AGNO AGENT] Starting EcoCash Assistant server...")
    print("📡 [AGNO AGENT] Server will run on http://localhost:8000")
    print("🔗 [AGNO AGENT] Ready to connect with CopilotKit frontend")
    print("📝 [AGNO AGENT] Debug mode enabled - extensive logging active")
    agui_app.serve(app="agent:app", port=8000, reload=True)
