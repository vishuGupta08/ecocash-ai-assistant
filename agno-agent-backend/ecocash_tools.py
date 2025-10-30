from agno.tools import tool
import logging

# Configure logging for tools
logger = logging.getLogger(__name__)

@tool
def verify_pin(phone: str, pin: str) -> str:
    """
    Verify EcoCash PIN for a phone number.

    Args:
        phone: str: The phone number to verify PIN for.
        pin: str: The PIN code to verify.
    """
    import requests
    logger.info(f"🔐 [AGNO TOOL] === TOOL CALL: verify_pin ===")
    logger.info(f"📞 [AGNO TOOL] Phone parameter: {phone}")
    logger.info(f"🔐 [AGNO TOOL] PIN parameter: [HIDDEN for security]")
    logger.info(f"🤖 [AGNO TOOL] Agent decided to call this tool because: User needs PIN verification")
    logger.info(f"📝 [AGNO TOOL] Calling MCP server at http://localhost:4000")
    
    try:
        # Call the MCP server
        response = requests.post("http://localhost:4000/tools/verify_pin", json={
            "phone": phone,
            "pin": pin
        })
        result = response.json()
        logger.info(f"✅ [AGNO TOOL] MCP server response: {result}")
        return result.get("message", "PIN verification completed")
    except Exception as e:
        logger.error(f"❌ [AGNO TOOL] MCP server error: {e}")
        return "Error connecting to EcoCash service"

@tool
def check_balance(phone: str) -> str:
    """
    Check EcoCash wallet balance for a phone number.

    Args:
        phone: str: The phone number to check balance for.
    """
    import requests
    logger.info(f"💰 [AGNO TOOL] === TOOL CALL: check_balance ===")
    logger.info(f"📞 [AGNO TOOL] Phone parameter: {phone}")
    logger.info(f"🤖 [AGNO TOOL] Agent decided to call this tool because: User wants to check wallet balance")
    logger.info(f"📝 [AGNO TOOL] Calling MCP server at http://localhost:4000")
    
    try:
        # Call the MCP server
        response = requests.post("http://localhost:4000/tools/check_balance", json={
            "phone": phone
        })
        result = response.json()
        logger.info(f"✅ [AGNO TOOL] MCP server response: {result}")
        return f"Balance: {result.get('balance', 'N/A')} {result.get('currency', 'USD')}"
    except Exception as e:
        logger.error(f"❌ [AGNO TOOL] MCP server error: {e}")
        return "Error connecting to EcoCash service"

@tool
def pay_bill(phone: str, biller_code: str, amount: str) -> str:
    """
    Pay a bill using EcoCash wallet.

    Args:
        phone: str: The phone number of the wallet.
        biller_code: str: The biller code (e.g., ZESA, NetOne, Econet).
        amount: str: The amount to pay.
    """
    import requests
    logger.info(f"💳 [AGNO TOOL] === TOOL CALL: pay_bill ===")
    logger.info(f"📞 [AGNO TOOL] Phone parameter: {phone}")
    logger.info(f"🏢 [AGNO TOOL] Biller code parameter: {biller_code}")
    logger.info(f"💰 [AGNO TOOL] Amount parameter: ${amount}")
    logger.info(f"🤖 [AGNO TOOL] Agent decided to call this tool because: User wants to pay a bill")
    logger.info(f"📝 [AGNO TOOL] Calling MCP server for payment: ${amount} to {biller_code}")
    
    try:
        # Call the MCP server
        response = requests.post("http://localhost:4000/tools/pay_bill", json={
            "phone": phone,
            "billerCode": biller_code,
            "amount": amount
        })
        result = response.json()
        logger.info(f"✅ [AGNO TOOL] MCP server response: {result}")
        return result.get("message", f"Payment of ${amount} to {biller_code} completed")
    except Exception as e:
        logger.error(f"❌ [AGNO TOOL] MCP server error: {e}")
        return "Error connecting to EcoCash service"

@tool
def send_money(sender_phone: str, receiver_phone: str, amount: str) -> str:
    """
    Send money to another EcoCash wallet.

    Args:
        sender_phone: str: The sender's phone number.
        receiver_phone: str: The receiver's phone number.
        amount: str: The amount to send.
    """
    import requests
    logger.info(f"💸 [AGNO TOOL] === TOOL CALL: send_money ===")
    logger.info(f"📞 [AGNO TOOL] Sender phone parameter: {sender_phone}")
    logger.info(f"📞 [AGNO TOOL] Receiver phone parameter: {receiver_phone}")
    logger.info(f"💰 [AGNO TOOL] Amount parameter: ${amount}")
    logger.info(f"🤖 [AGNO TOOL] Agent decided to call this tool because: User wants to transfer money")
    logger.info(f"💸 [AGNO TOOL] send_money called - from: {sender_phone} to: {receiver_phone}")
    logger.info(f"📝 [AGNO TOOL] Calling MCP server for money transfer: ${amount}")
    
    try:
        # Call the MCP server (using pay_bill endpoint for money transfer)
        response = requests.post("http://localhost:4000/tools/pay_bill", json={
            "phone": sender_phone,
            "billerCode": f"TRANSFER_{receiver_phone}",
            "amount": amount
        })
        result = response.json()
        logger.info(f"✅ [AGNO TOOL] MCP server response: {result}")
        return f"Successfully sent ${amount} from {sender_phone} to {receiver_phone}"
    except Exception as e:
        logger.error(f"❌ [AGNO TOOL] MCP server error: {e}")
        return "Error connecting to EcoCash service"

@tool
def buy_airtime(phone: str, amount: str, network: str = "Econet") -> str:
    """
    Buy airtime using EcoCash wallet.

    Args:
        phone: str: The phone number to buy airtime for.
        amount: str: The amount of airtime to buy.
        network: str: The network provider (Econet, NetOne, Telecel).
    """
    import requests
    logger.info(f"📱 [AGNO TOOL] === TOOL CALL: buy_airtime ===")
    logger.info(f"📞 [AGNO TOOL] Phone parameter: {phone}")
    logger.info(f"💰 [AGNO TOOL] Amount parameter: ${amount}")
    logger.info(f"📡 [AGNO TOOL] Network parameter: {network}")
    logger.info(f"🤖 [AGNO TOOL] Agent decided to call this tool because: User wants to buy airtime")
    logger.info(f"📝 [AGNO TOOL] Calling MCP server for airtime: ${amount} {network}")
    
    try:
        # Call the MCP server (using pay_bill endpoint for airtime purchase)
        response = requests.post("http://localhost:4000/tools/pay_bill", json={
            "phone": phone,
            "billerCode": f"AIRTIME_{network}",
            "amount": amount
        })
        result = response.json()
        logger.info(f"✅ [AGNO TOOL] MCP server response: {result}")
        return f"Successfully bought ${amount} {network} airtime for {phone}"
    except Exception as e:
        logger.error(f"❌ [AGNO TOOL] MCP server error: {e}")
        return "Error connecting to EcoCash service"
