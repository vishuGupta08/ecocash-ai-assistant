import logging
from dynamic_tools import dynamic_tool_generator

# Configure logging for tools
logger = logging.getLogger(__name__)

# Generate tools dynamically from MCP manifest
logger.info(f"� [MANIFEST TOOLS] Generating tools dynamically from MCP manifest...")

try:
    # Generate all tools from manifest
    manifest_tools = dynamic_tool_generator.generate_tools_from_manifest()
    
    if manifest_tools:
        logger.info(f"✅ [MANIFEST TOOLS] Successfully generated {len(manifest_tools)} tools from manifest")
        logger.info(f"�️ [MANIFEST TOOLS] Available tools: {dynamic_tool_generator.list_generated_tools()}")
        
        # Extract individual tools for import
        verify_pin = dynamic_tool_generator.get_tool_by_name("verify_pin")
        check_balance = dynamic_tool_generator.get_tool_by_name("check_balance") 
        pay_bill = dynamic_tool_generator.get_tool_by_name("pay_bill")
        
        logger.info(f"� [MANIFEST TOOLS] Core tools extracted: verify_pin, check_balance, pay_bill")
        
    else:
        logger.error(f"❌ [MANIFEST TOOLS] No tools generated from manifest")
        raise Exception("Failed to generate tools from manifest")
        
except Exception as e:
    logger.error(f"❌ [MANIFEST TOOLS] Failed to generate tools from manifest: {e}")
    logger.error(f"⚠️ [MANIFEST TOOLS] Falling back to static tool definitions...")
    
    # Fallback to static tools if manifest generation fails
    from agno.tools import tool
    from mcp_client import mcp_client
    
    @tool
    def verify_pin(phone: str, pin: str) -> str:
        """Fallback verify_pin tool"""
        return mcp_client.call_tool("verify_pin", {"phone": phone, "pin": pin}).get("message", "PIN verification completed")
    
    @tool
    def check_balance(phone: str) -> str:
        """Fallback check_balance tool"""
        result = mcp_client.call_tool("check_balance", {"phone": phone})
        return f"Balance: {result.get('balance', 'N/A')} {result.get('currency', 'USD')}"
    
    @tool  
    def pay_bill(phone: str, biller_code: str, amount: str) -> str:
        """Fallback pay_bill tool"""
        result = mcp_client.call_tool("pay_bill", {"phone": phone, "billerCode": biller_code, "amount": amount})
        return result.get("message", f"Payment of ${amount} to {biller_code} completed")

# Create additional dynamic tools for send_money and buy_airtime
# These use the pay_bill tool from manifest but with different business logic

from agno.tools import tool

@tool
def send_money(sender_phone: str, receiver_phone: str, amount: str) -> str:
    """
    Send money to another EcoCash wallet.
    
    This tool uses the manifest-discovered pay_bill tool with special biller code for transfers.

    Args:
        sender_phone: str: The sender's phone number.
        receiver_phone: str: The receiver's phone number.
        amount: str: The amount to send.
    """
    logger.info(f"� [DYNAMIC TOOL] === MANIFEST-DRIVEN TOOL CALL: send_money ===")
    logger.info(f"� [DYNAMIC TOOL] Using pay_bill tool from manifest for money transfer")
    logger.info(f"� [DYNAMIC TOOL] Sender: {sender_phone}, Receiver: {receiver_phone}, Amount: ${amount}")
    
    try:
        # Use the manifest-discovered pay_bill tool
        pay_bill_tool = dynamic_tool_generator.get_tool_by_name("pay_bill")
        if pay_bill_tool:
            # Call pay_bill with transfer-specific biller code using entrypoint
            result = pay_bill_tool.entrypoint(
                phone=sender_phone,
                billerCode=f"TRANSFER_{receiver_phone}",
                amount=amount
            )
            logger.info(f"✅ [DYNAMIC TOOL] Transfer completed via manifest tool")
            return f"Successfully sent ${amount} from {sender_phone} to {receiver_phone}"
        else:
            logger.error(f"❌ [DYNAMIC TOOL] pay_bill tool not found in manifest")
            return "Error: Transfer service unavailable"
    except Exception as e:
        logger.error(f"❌ [DYNAMIC TOOL] Transfer error: {e}")
        return f"Error sending money: {str(e)}"

@tool
def buy_airtime(phone: str, amount: str, network: str = "Econet") -> str:
    """
    Buy airtime using EcoCash wallet.
    
    This tool uses the manifest-discovered pay_bill tool with airtime-specific biller codes.

    Args:
        phone: str: The phone number to buy airtime for.
        amount: str: The amount of airtime to buy.
        network: str: The network provider (Econet, NetOne, Telecel).
    """
    logger.info(f"📱 [DYNAMIC TOOL] === MANIFEST-DRIVEN TOOL CALL: buy_airtime ===")
    logger.info(f"� [DYNAMIC TOOL] Using pay_bill tool from manifest for airtime purchase")
    logger.info(f"� [DYNAMIC TOOL] Phone: {phone}, Amount: ${amount}, Network: {network}")
    
    try:
        # Use the manifest-discovered pay_bill tool
        pay_bill_tool = dynamic_tool_generator.get_tool_by_name("pay_bill")
        if pay_bill_tool:
            # Call pay_bill with airtime-specific biller code using entrypoint
            result = pay_bill_tool.entrypoint(
                phone=phone,
                billerCode=f"AIRTIME_{network}",
                amount=amount
            )
            logger.info(f"✅ [DYNAMIC TOOL] Airtime purchase completed via manifest tool")
            return f"Successfully bought ${amount} {network} airtime for {phone}"
        else:
            logger.error(f"❌ [DYNAMIC TOOL] pay_bill tool not found in manifest")
            return "Error: Airtime service unavailable"
    except Exception as e:
        logger.error(f"❌ [DYNAMIC TOOL] Airtime purchase error: {e}")
        return f"Error buying airtime: {str(e)}"

# Make generated tools available at module level
verify_pin = manifest_tools.get('verify_pin')
check_balance = manifest_tools.get('check_balance') 
pay_bill = manifest_tools.get('pay_bill')

# Export all tools for the agent
__all__ = ['verify_pin', 'check_balance', 'pay_bill', 'send_money', 'buy_airtime']
