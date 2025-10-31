"""
MCP Client for Agno Agent - Discovers tools via manifest
"""
import requests
import logging
from typing import Dict, List, Any

logger = logging.getLogger(__name__)

class MCPClient:
    def __init__(self, mcp_server_url: str = "http://localhost:4000"):
        self.base_url = mcp_server_url
        self.manifest = None
        self.tools = {}
        
    def discover_tools(self) -> Dict[str, Any]:
        """Discover available tools from MCP server manifest"""
        logger.info(f"🔍 [MCP CLIENT] Discovering tools from {self.base_url}/manifest")
        
        try:
            response = requests.get(f"{self.base_url}/manifest")
            response.raise_for_status()
            self.manifest = response.json()
            
            logger.info(f"📋 [MCP CLIENT] Manifest received: {self.manifest['name']} v{self.manifest['version']}")
            logger.info(f"🛠️ [MCP CLIENT] Found {len(self.manifest['tools'])} tools:")
            
            # Cache tool information
            for tool in self.manifest['tools']:
                self.tools[tool['name']] = tool
                logger.info(f"  • {tool['name']}: {tool['description']}")
                
            return self.tools
            
        except Exception as e:
            logger.error(f"❌ [MCP CLIENT] Failed to discover tools: {e}")
            raise
    
    def get_tool_info(self, tool_name: str) -> Dict[str, Any]:
        """Get information about a specific tool"""
        if not self.tools:
            self.discover_tools()
            
        if tool_name not in self.tools:
            available_tools = list(self.tools.keys())
            raise ValueError(f"Tool '{tool_name}' not found. Available tools: {available_tools}")
            
        return self.tools[tool_name]
    
    def call_tool(self, tool_name: str, parameters: Dict[str, Any]) -> Dict[str, Any]:
        """Call a tool with proper parameter validation"""
        logger.info(f"🔧 [MCP CLIENT] Calling tool: {tool_name}")
        logger.info(f"📝 [MCP CLIENT] Parameters: {parameters}")
        
        # Get tool info for validation
        tool_info = self.get_tool_info(tool_name)
        
        # Validate required parameters
        required_params = tool_info['inputSchema'].get('required', [])
        provided_params = set(parameters.keys())
        required_params_set = set(required_params)
        
        if not required_params_set.issubset(provided_params):
            missing = required_params_set - provided_params
            raise ValueError(f"Missing required parameters for {tool_name}: {missing}")
        
        # Call the tool endpoint
        endpoint = f"{self.base_url}/tools/{tool_name}"
        logger.info(f"📡 [MCP CLIENT] Calling endpoint: {endpoint}")
        
        try:
            response = requests.post(endpoint, json=parameters)
            response.raise_for_status()
            result = response.json()
            
            logger.info(f"✅ [MCP CLIENT] Tool call successful")
            logger.info(f"📤 [MCP CLIENT] Response: {result}")
            
            return result
            
        except Exception as e:
            logger.error(f"❌ [MCP CLIENT] Tool call failed: {e}")
            raise
    
    def list_available_tools(self) -> List[str]:
        """List all available tool names"""
        if not self.tools:
            self.discover_tools()
            
        return list(self.tools.keys())

# Global MCP client instance
mcp_client = MCPClient()
