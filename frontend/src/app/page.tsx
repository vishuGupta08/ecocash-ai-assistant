"use client";

import { useState, useEffect } from "react";
import { useCopilotAction, useCopilotReadable } from "@copilotkit/react-core";
import { CopilotSidebar, CopilotChat } from "@copilotkit/react-ui";

console.log("🚀 [FRONTEND] Loading EcoCash page component...");

export default function EcoCashPage() {
  console.log("🔧 [FRONTEND] Initializing EcoCash page state...");
  
  const [themeColor, setThemeColor] = useState("#00a859"); // EcoCash green
  const [walletBalance, setWalletBalance] = useState("Loading...");
  const [lastTransaction, setLastTransaction] = useState<any>(null);
  const [pin, setPin] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  // Suppress unused variable warnings for now
  console.log("📝 [FRONTEND] Current state:", { themeColor, pin });

  useEffect(() => {
    console.log("✅ [FRONTEND] EcoCash page component mounted");
    console.log("📝 [FRONTEND] Setting up CopilotKit actions and state...");
  }, []);

  // Make current state readable to Copilot
  useCopilotReadable({
    description: "Current EcoCash wallet state",
    value: {
      balance: walletBalance,
      phoneNumber: phoneNumber,
      lastTransaction: lastTransaction,
    },
  });

  // EcoCash Frontend Actions
  console.log("🔧 [FRONTEND] Registering CopilotKit actions...");
  
  useCopilotAction({
    name: "verify_pin",
    parameters: [
      { name: "phone", type: "string", required: true },
      { name: "pin", type: "string", required: true }
    ],
    handler: ({ phone, pin }) => {
      console.log(`🔐 [FRONTEND ACTION] verify_pin called for phone: ${phone}`);
      console.log(`📝 [FRONTEND ACTION] Verifying PIN (mock implementation)`);
      
      // Mock PIN verification - in real app this would be secure
      const isValid = pin === "1234"; // Mock validation
      if (isValid) {
        console.log(`✅ [FRONTEND ACTION] PIN verification successful`);
        setPhoneNumber(phone);
        setPin(pin);
      } else {
        console.log(`❌ [FRONTEND ACTION] PIN verification failed`);
      }
      const result = isValid ? "PIN verified successfully" : "Invalid PIN";
      console.log(`📤 [FRONTEND ACTION] Returning result: ${result}`);
      return result;
    },
  });

  useCopilotAction({
    name: "check_balance",
    parameters: [
      { name: "phone", type: "string", required: true }
    ],
    handler: ({ phone }) => {
      console.log(`💰 [FRONTEND ACTION] check_balance called for phone: ${phone}`);
      console.log(`📝 [FRONTEND ACTION] Fetching wallet balance (mock implementation)`);
      
      // Mock balance check
      console.log(`🔍 [FRONTEND ACTION] Processing balance request...`);
      const mockBalance = "$23.50";
      setWalletBalance(mockBalance);
      setPhoneNumber(phone);
      const result = `Current balance for ${phone}: ${mockBalance}`;
      console.log(`✅ [FRONTEND ACTION] Balance retrieved: ${mockBalance}`);
      console.log(`📤 [FRONTEND ACTION] Returning result: ${result}`);
      return result;
    },
  });

  useCopilotAction({
    name: "pay_bill",
    parameters: [
      { name: "phone", type: "string", required: true },
      { name: "biller_code", type: "string", required: true },
      { name: "amount", type: "string", required: true }
    ],
    handler: ({ phone, biller_code, amount }) => {
      console.log(`💳 [FRONTEND ACTION] pay_bill called - phone: ${phone}, biller: ${biller_code}, amount: ${amount}`);
      console.log(`📝 [FRONTEND ACTION] Processing bill payment (mock implementation)`);
      
      // Mock bill payment
      console.log(`🔍 [FRONTEND ACTION] Creating payment transaction...`);
      const transaction = {
        type: "Bill Payment",
        biller: biller_code,
        amount: amount,
        timestamp: new Date().toISOString(),
        status: "SUCCESS"
      };
      setLastTransaction(transaction);
      const result = `Successfully paid $${amount} to ${biller_code}`;
      console.log(`✅ [FRONTEND ACTION] Bill payment successful`);
      console.log(`📤 [FRONTEND ACTION] Returning result: ${result}`);
      return result;
    },
  });

  useCopilotAction({
    name: "send_money",
    parameters: [
      { name: "sender_phone", type: "string", required: true },
      { name: "receiver_phone", type: "string", required: true },
      { name: "amount", type: "string", required: true }
    ],
    handler: ({ sender_phone, receiver_phone, amount }) => {
      console.log(`💸 [FRONTEND ACTION] send_money called - from: ${sender_phone} to: ${receiver_phone}, amount: ${amount}`);
      console.log(`📝 [FRONTEND ACTION] Processing money transfer (mock implementation)`);
      
      // Mock money transfer
      console.log(`🔍 [FRONTEND ACTION] Creating transfer transaction...`);
      const transaction = {
        type: "Money Transfer",
        receiver: receiver_phone,
        amount: amount,
        timestamp: new Date().toISOString(),
        status: "SUCCESS"
      };
      setLastTransaction(transaction);
      const result = `Successfully sent $${amount} to ${receiver_phone}`;
      console.log(`✅ [FRONTEND ACTION] Money transfer successful`);
      console.log(`📤 [FRONTEND ACTION] Returning result: ${result}`);
      return result;
    },
  });

  useCopilotAction({
    name: "buy_airtime",
    parameters: [
      { name: "phone", type: "string", required: true },
      { name: "amount", type: "string", required: true },
      { name: "network", type: "string", required: false }
    ],
    handler: ({ phone, amount, network = "Econet" }) => {
      console.log(`📱 [FRONTEND ACTION] buy_airtime called - phone: ${phone}, amount: ${amount}, network: ${network}`);
      console.log(`📝 [FRONTEND ACTION] Processing airtime purchase (mock implementation)`);
      
      // Mock airtime purchase
      console.log(`🔍 [FRONTEND ACTION] Creating airtime transaction...`);
      const transaction = {
        type: "Airtime Purchase",
        network: network,
        amount: amount,
        timestamp: new Date().toISOString(),
        status: "SUCCESS"
      };
      setLastTransaction(transaction);
      const result = `Successfully bought $${amount} ${network} airtime`;
      console.log(`✅ [FRONTEND ACTION] Airtime purchase successful`);
      console.log(`📤 [FRONTEND ACTION] Returning result: ${result}`);
      return result;
    },
  });

  console.log("✅ [FRONTEND] All CopilotKit actions registered successfully");
  console.log("🎨 [FRONTEND] Rendering EcoCash UI...");

  return (
        <CopilotChat
          labels={{
            title: "🤖 EcoCash Assistant",
            initial: "👋 Welcome to EcoCash AI Assistant!\n\nI can help you with:\n• Balance checks\n• PIN verification\n• Bill payments\n• Money transfers\n• Airtime purchases\n\nWhat would you like to do today?"
          }}
        />
    // <main style={{ "--copilot-kit-primary-color": themeColor } as any}>
    //   <div className="h-screen flex bg-gray-900">
    //     {/* Main Content */}
    //     <div className="flex-1 flex items-center justify-center p-8">
    //       <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-4xl w-full border-4 border-gray-800">
    //         {/* Header */}
    //         <div className="text-center mb-8">
    //           <h1 className="text-5xl font-black text-gray-900 mb-4">
    //             💳 EcoCash AI Assistant
    //           </h1>
    //           <p className="text-xl text-gray-700 font-bold">
    //             Your intelligent mobile wallet companion
    //           </p>
    //         </div>

    //         {/* Wallet Status */}
    //         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
    //           <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 rounded-xl text-white">
    //             <h3 className="text-lg font-bold mb-2">💰 Current Balance</h3>
    //             <p className="text-3xl font-black">{walletBalance}</p>
    //             {phoneNumber && (
    //               <p className="text-sm opacity-90 mt-2">📱 {phoneNumber}</p>
    //             )}
    //           </div>

    //           <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 rounded-xl text-white">
    //             <h3 className="text-lg font-bold mb-2">📋 Last Transaction</h3>
    //             {lastTransaction ? (
    //               <div>
    //                 <p className="font-bold">{lastTransaction.type}</p>
    //                 <p className="text-sm opacity-90">${lastTransaction.amount}</p>
    //                 <p className="text-xs opacity-75 mt-1">
    //                   {new Date(lastTransaction.timestamp).toLocaleString()}
    //                 </p>
    //               </div>
    //             ) : (
    //               <p className="text-sm opacity-90">No recent transactions</p>
    //             )}
    //           </div>
    //         </div>

    //         {/* Features Grid */}
    //         <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
    //           <div className="bg-gray-100 p-4 rounded-lg text-center">
    //             <div className="text-2xl mb-2">✅</div>
    //             <h4 className="font-bold text-gray-800">PIN Verification</h4>
    //             <p className="text-xs text-gray-600">Secure access</p>
    //           </div>
    //           <div className="bg-gray-100 p-4 rounded-lg text-center">
    //             <div className="text-2xl mb-2">💰</div>
    //             <h4 className="font-bold text-gray-800">Balance Check</h4>
    //             <p className="text-xs text-gray-600">Real-time balance</p>
    //           </div>
    //           <div className="bg-gray-100 p-4 rounded-lg text-center">
    //             <div className="text-2xl mb-2">🧾</div>
    //             <h4 className="font-bold text-gray-800">Bill Payments</h4>
    //             <p className="text-xs text-gray-600">ZESA, Water, etc.</p>
    //           </div>
    //           <div className="bg-gray-100 p-4 rounded-lg text-center">
    //             <div className="text-2xl mb-2">💸</div>
    //             <h4 className="font-bold text-gray-800">Send Money</h4>
    //             <p className="text-xs text-gray-600">Fast transfers</p>
    //           </div>
    //           <div className="bg-gray-100 p-4 rounded-lg text-center">
    //             <div className="text-2xl mb-2">📱</div>
    //             <h4 className="font-bold text-gray-800">Buy Airtime</h4>
    //             <p className="text-xs text-gray-600">All networks</p>
    //           </div>
    //           <div className="bg-gray-100 p-4 rounded-lg text-center">
    //             <div className="text-2xl mb-2">🤖</div>
    //             <h4 className="font-bold text-gray-800">AI Assistant</h4>
    //             <p className="text-xs text-gray-600">Smart help</p>
    //           </div>
    //         </div>

    //         {/* Instructions */}
    //         <div className="bg-green-50 border-4 border-green-200 rounded-lg p-6">
    //           <h3 className="text-xl font-black text-green-800 mb-4">
    //             🚀 Try These Commands:
    //           </h3>
    //           <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-green-700 font-bold">
    //             <div className="bg-white p-3 rounded border">
    //               • "Check my balance for 263778123456"
    //             </div>
    //             <div className="bg-white p-3 rounded border">
    //               • "Verify PIN 1234 for 263778123456"
    //             </div>
    //             <div className="bg-white p-3 rounded border">
    //               • "Pay $10 ZESA bill"
    //             </div>
    //             <div className="bg-white p-3 rounded border">
    //               • "Send $5 to 263771234567"
    //             </div>
    //             <div className="bg-white p-3 rounded border">
    //               • "Buy $2 Econet airtime"
    //             </div>
    //             <div className="bg-white p-3 rounded border">
    //               • "Help me pay my electricity bill"
    //             </div>
    //           </div>
    //         </div>
    //       </div>
    //     </div>

    //     {/* Copilot Sidebar */}
    //     <CopilotChat
    //       labels={{
    //         title: "🤖 EcoCash Assistant",
    //         initial: "👋 Welcome to EcoCash AI Assistant!\n\nI can help you with:\n• Balance checks\n• PIN verification\n• Bill payments\n• Money transfers\n• Airtime purchases\n\nWhat would you like to do today?"
    //       }}
    //     />
    //   </div>
    // </main>
  );
}
