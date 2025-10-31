import React from "react";
import { CopilotKit } from "@copilotkit/react-core";
import { CopilotChat } from "@copilotkit/react-ui";
import "@copilotkit/react-ui/styles.css";

const BACKEND_URL = "http://localhost:5050/copilot";

export default function App() {
  return (
    <CopilotKit runtimeUrl={BACKEND_URL}>
      <div className="min-h-screen bg-ecogreen flex flex-col items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-ecogreen mb-2">
              💳 EcoCash Assistant
            </h1>
            <p className="text-gray-600">
              Hi! I'm your EcoCash Assistant. I can help you check your balance, 
              verify your PIN, or pay bills. Just start chatting!
            </p>
          </div>
          
          <div className="h-96">
            <CopilotChat 
              labels={{
                title: "EcoCash Assistant",
                initial: "Hello! How can I help you with your EcoCash wallet today?",
              }}
              className="h-full"
            />
          </div>
          
          <div className="mt-4 text-xs text-gray-500 text-center">
            <p>🔒 Your PIN is kept secure and only used for verification</p>
            <p>💡 Try: "Check my balance for 263778123456" or "Pay ZESA bill"</p>
          </div>
        </div>
      </div>
    </CopilotKit>
  );
}useState } from "react";
import { CopilotChat } from "@copilotkit/react-ui";

const BACKEND_URL = "http://localhost:5050";

export default function App() {
  return (
    <div className="min-h-screen bg-ecogreen flex flex-col items-center justify-center">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-ecogreen mb-2">EcoCash Assistant</h1>
        <p className="mb-4 text-gray-700">Hi! I’m your EcoCash Assistant. You can check your balance, verify your PIN, or pay bills.</p>
        <CopilotChat backendUrl={BACKEND_URL} />
      </div>
    </div>
  );
}
