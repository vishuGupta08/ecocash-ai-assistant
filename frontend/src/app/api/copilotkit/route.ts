import {
  CopilotRuntime,
  ExperimentalEmptyAdapter,
  copilotRuntimeNextJSAppRouterEndpoint,
} from "@copilotkit/runtime";

import { AgnoAgent } from "@ag-ui/agno"
import { NextRequest } from "next/server";

console.log("🚀 [API ROUTE] Loading CopilotKit API route...");
console.log("📦 [API ROUTE] Setting up CopilotRuntime and Agno integration");
 
// 1. You can use any service adapter here for multi-agent support. We use
//    the empty adapter since we're only using one agent.
console.log("🔧 [API ROUTE] Creating ExperimentalEmptyAdapter...");
const serviceAdapter = new ExperimentalEmptyAdapter();
console.log("✅ [API ROUTE] Service adapter created");
 
// 2. Create the CopilotRuntime instance and utilize the Agno AG-UI
//    integration to setup the connection.
console.log("🔧 [API ROUTE] Creating AgnoAgent connection to http://localhost:8000/agui");
const agnoAgent = new AgnoAgent({url: "http://localhost:8000/agui"});
console.log("✅ [API ROUTE] AgnoAgent instance created");

console.log("🔧 [API ROUTE] Creating CopilotRuntime with EcoCash agent...");
const runtime = new CopilotRuntime({
  agents: {
    // Our FastAPI endpoint URL
    "ecocash_agent": agnoAgent,
  }   
});
console.log("✅ [API ROUTE] CopilotRuntime created with ecocash_agent");
 
// 3. Build a Next.js API route that handles the CopilotKit runtime requests.
console.log("🔧 [API ROUTE] Setting up POST endpoint handler...");
export const POST = async (req: NextRequest) => {
  console.log("📨 [API ROUTE] POST request received to /api/copilotkit");
  console.log("🔧 [API ROUTE] Creating request handler...");
  
  const { handleRequest } = copilotRuntimeNextJSAppRouterEndpoint({
    runtime, 
    serviceAdapter,
    endpoint: "/api/copilotkit",
  });
  
  console.log("📡 [API ROUTE] Forwarding request to CopilotRuntime...");
  
  try {
    const response = await handleRequest(req);
    console.log("✅ [API ROUTE] Request handled successfully");
    return response;
  } catch (error) {
    console.error("❌ [API ROUTE] Error handling request:", error);
    throw error;
  }
};
