"""
Dynamic Tool Generator for Agno Agent
Creates Agno tools dynamically from MCP server manifest
"""
import logging
from typing import Dict, Any, List, Callable
from agno.tools import tool
from mcp_client import mcp_client

logger = logging.getLogger(__name__)

class DynamicToolGenerator:
    def __init__(self, mcp_client_or_url):
        # Handle both MCPClient instance and URL string
        if isinstance(mcp_client_or_url, str):
            # If it's a URL string, create MCPClient
            from mcp_client import MCPClient
            self.mcp_client = MCPClient(mcp_client_or_url)
        else:
            # If it's already an MCPClient instance
            self.mcp_client = mcp_client_or_url
        self.generated_tools = {}
        
    def generate_tools_from_manifest(self) -> Dict[str, Any]:
        """
        Generate Agno tools from MCP manifest.
        
        Returns:
            Dict[str, Any]: Dictionary mapping tool names to generated tool functions
        """
        try:
            tools = self.mcp_client.discover_tools()
            generated_tools = {}
            
            for tool_name, tool_info in tools.items():
                logger.info(f"� [DYNAMIC TOOLS] Generating tool: {tool_name}")
                
                # Generate dynamic tool function
                tool_func = self._create_tool_function(tool_name, tool_info)
                
                # Apply Agno @tool decorator
                decorated_tool = tool(tool_func)
                
                generated_tools[tool_name] = decorated_tool
                logger.info(f"✅ [DYNAMIC TOOLS] Successfully generated: {tool_name}")
            
            # Store generated tools for later access
            self._generated_tools = generated_tools
            
            logger.info(f"� [DYNAMIC TOOLS] Generated {len(generated_tools)} tools from manifest")
            return generated_tools
            
        except Exception as e:
            logger.error(f"❌ [DYNAMIC TOOLS] Failed to generate tools from manifest: {e}")
            return {}
    
    def get_tool_by_name(self, tool_name: str) -> Any:
        """
        Get a specific generated tool by name.
        
        Args:
            tool_name: str: Name of the tool to retrieve
            
        Returns:
            Any: The generated tool function, or None if not found
        """
        # Check if tools have been generated and stored
        if hasattr(self, '_generated_tools') and self._generated_tools:
            tool = self._generated_tools.get(tool_name)
            if tool:
                return tool
        
        # If tools haven't been generated yet, generate them first
        tools = self.generate_tools_from_manifest()
        return tools.get(tool_name)
    
    def _create_tool_function(self, tool_name: str, tool_info: Dict[str, Any]) -> Any:
        """
        Create a dynamic tool function from MCP tool information.
        
        Args:
            tool_name: str: Name of the tool
            tool_info: Dict[str, Any]: Tool schema and metadata from manifest
            
        Returns:
            Any: Generated tool function
        """
        description = tool_info.get('description', f'Tool: {tool_name}')
        input_schema = tool_info.get('inputSchema', {})
        properties = input_schema.get('properties', {})
        required = input_schema.get('required', [])
        
        # Create function signature dynamically
        def dynamic_tool_function(*args, **kwargs):
            """Dynamically generated tool function from MCP manifest"""
            logger.info(f"🔧 [DYNAMIC TOOL] === MANIFEST-DRIVEN TOOL CALL: {tool_name} ===")
            logger.info(f"📋 [DYNAMIC TOOL] Raw args: {args}, kwargs: {kwargs}")
            
            # Handle different parameter passing patterns from Agno framework
            if len(args) == 0 and 'args' in kwargs and isinstance(kwargs['args'], dict):
                # Agno framework passes parameters in 'args' key
                actual_params = kwargs['args']
                logger.info(f"📋 [DYNAMIC TOOL] Agno args format: {actual_params}")
            elif len(args) == 0 and len(kwargs) == 1 and 'kwargs' in kwargs:
                # Parameters are wrapped in a 'kwargs' key
                actual_params = kwargs['kwargs']
                logger.info(f"📋 [DYNAMIC TOOL] Unwrapped kwargs: {actual_params}")
            elif len(args) == 1 and isinstance(args[0], dict) and len(kwargs) == 0:
                # Parameters passed as single dict argument
                actual_params = args[0]
                logger.info(f"📋 [DYNAMIC TOOL] Parameters from args: {actual_params}")
            else:
                # Parameters passed normally
                actual_params = kwargs
                logger.info(f"📋 [DYNAMIC TOOL] Direct parameters: {actual_params}")
            
            logger.info(f"🤖 [DYNAMIC TOOL] Agent using manifest-discovered tool: {tool_name}")
            
            try:
                # Validate required parameters
                for param in required:
                    if param not in actual_params:
                        error_msg = f"Missing required parameter: {param}"
                        logger.error(f"❌ [DYNAMIC TOOL] {error_msg}")
                        return f"Error: {error_msg}"
                
                # Call the actual MCP tool
                result = self.mcp_client.call_tool(tool_name, actual_params)
                logger.info(f"✅ [DYNAMIC TOOL] MCP tool result: {result}")
                
                # Return formatted result
                if isinstance(result, dict):
                    return result.get('message', str(result))
                return str(result)
                
            except Exception as e:
                logger.error(f"❌ [DYNAMIC TOOL] Tool execution error: {e}")
                return f"Error executing {tool_name}: {str(e)}"
        
        # Set function metadata
        dynamic_tool_function.__name__ = tool_name
        dynamic_tool_function.__doc__ = f"{description}\n\nDynamically generated from MCP manifest."
        
        # Add parameter information to docstring
        if properties:
            param_docs = []
            for param_name, param_info in properties.items():
                param_type = param_info.get('type', 'str')
                param_desc = param_info.get('description', f'{param_name} parameter')
                required_marker = ' (required)' if param_name in required else ''
                param_docs.append(f"    {param_name}: {param_type}: {param_desc}{required_marker}")
            
            if param_docs:
                dynamic_tool_function.__doc__ += f"\n\nArgs:\n" + "\n".join(param_docs)
        
        return dynamic_tool_function
    
    def _create_agno_tool_from_manifest(self, tool_def: Dict[str, Any]) -> Callable:
        """Create a single Agno tool from manifest definition"""
        tool_name = tool_def['name']
        tool_description = tool_def['description']
        input_schema = tool_def['inputSchema']
        
        logger.info(f"🔨 [DYNAMIC TOOLS] Creating tool: {tool_name}")
        logger.info(f"📝 [DYNAMIC TOOLS] Description: {tool_description}")
        
        # Extract parameter information from schema
        properties = input_schema.get('properties', {})
        required_params = set(input_schema.get('required', []))
        
        # Build parameter signature dynamically
        param_info = {}
        for param_name, param_def in properties.items():
            param_info[param_name] = {
                'type': param_def.get('type', 'string'),
                'description': param_def.get('description', ''),
                'required': param_name in required_params
            }
        
        logger.info(f"🔍 [DYNAMIC TOOLS] Parameters for {tool_name}: {list(param_info.keys())}")
        
        # Create the dynamic tool function
        def dynamic_tool_function(**kwargs):
            # Log the tool call with manifest info
            logger.info(f"🎯 [DYNAMIC TOOL] === MANIFEST-DRIVEN TOOL CALL: {tool_name} ===")
            logger.info(f"📋 [DYNAMIC TOOL] Tool discovered from MCP manifest")
            logger.info(f"📝 [DYNAMIC TOOL] Description: {tool_description}")
            logger.info(f"🔧 [DYNAMIC TOOL] Parameters provided: {list(kwargs.keys())}")
            
            # Validate required parameters
            provided_params = set(kwargs.keys())
            missing_required = required_params - provided_params
            
            if missing_required:
                error_msg = f"Missing required parameters: {missing_required}"
                logger.error(f"❌ [DYNAMIC TOOL] {error_msg}")
                return f"Error: {error_msg}"
            
            # Log each parameter (hide sensitive data)
            for param_name, param_value in kwargs.items():
                if 'pin' in param_name.lower() or 'password' in param_name.lower():
                    logger.info(f"🔐 [DYNAMIC TOOL] {param_name}: [HIDDEN for security]")
                else:
                    logger.info(f"📝 [DYNAMIC TOOL] {param_name}: {param_value}")
            
            logger.info(f"🤖 [DYNAMIC TOOL] Calling MCP server via manifest-discovered endpoint")
            
            try:
                # Call the MCP server using the client
                result = self.mcp_client.call_tool(tool_name, kwargs)
                logger.info(f"✅ [DYNAMIC TOOL] MCP server response: {result}")
                
                # Return appropriate response based on tool
                if tool_name == "verify_pin":
                    return result.get("message", "PIN verification completed")
                elif tool_name == "check_balance":
                    return f"Balance: {result.get('balance', 'N/A')} {result.get('currency', 'USD')}"
                elif tool_name == "pay_bill":
                    return result.get("message", f"Payment completed")
                else:
                    # Generic response for any other tools
                    if isinstance(result, dict) and 'message' in result:
                        return result['message']
                    else:
                        return str(result)
                        
            except Exception as e:
                logger.error(f"❌ [DYNAMIC TOOL] MCP server error: {e}")
                return f"Error calling {tool_name}: {str(e)}"
        
        # Set function metadata
        dynamic_tool_function.__name__ = tool_name
        dynamic_tool_function.__doc__ = f"""{tool_description}
        
This tool was dynamically generated from the MCP server manifest.

Parameters:
{self._format_parameters_doc(param_info)}
        """
        
        # Convert to Agno tool with proper type annotations
        if tool_name == "verify_pin":
            @tool
            def verify_pin(phone: str, pin: str) -> str:
                return dynamic_tool_function(phone=phone, pin=pin)
            return verify_pin
            
        elif tool_name == "check_balance":
            @tool  
            def check_balance(phone: str) -> str:
                return dynamic_tool_function(phone=phone)
            return check_balance
            
        elif tool_name == "pay_bill":
            @tool
            def pay_bill(phone: str, billerCode: str, amount: str) -> str:
                return dynamic_tool_function(phone=phone, billerCode=billerCode, amount=amount)
            return pay_bill
            
        else:
            # Generic tool for any other manifest tools
            @tool
            def generic_tool(**kwargs) -> str:
                return dynamic_tool_function(**kwargs)
            generic_tool.__name__ = tool_name
            generic_tool.__doc__ = dynamic_tool_function.__doc__
            return generic_tool
    
    def _format_parameters_doc(self, param_info: Dict[str, Any]) -> str:
        """Format parameter information for docstring"""
        lines = []
        for param_name, info in param_info.items():
            required_marker = "(required)" if info['required'] else "(optional)"
            lines.append(f"  - {param_name} ({info['type']}): {info['description']} {required_marker}")
        return "\n".join(lines)
    

    
    def list_generated_tools(self) -> List[str]:
        """List all generated tool names"""
        if hasattr(self, '_generated_tools') and self._generated_tools:
            return list(self._generated_tools.keys())
        return []

# Global instance - create with URL instead of mcp_client object
dynamic_tool_generator = DynamicToolGenerator('http://localhost:4000')
