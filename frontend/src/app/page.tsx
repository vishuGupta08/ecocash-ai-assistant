"use client";

import { useState, useEffect } from "react";
import { useCopilotAction, useCopilotReadable, useCopilotChat } from "@copilotkit/react-core";
import { CopilotSidebar, CopilotChat } from "@copilotkit/react-ui";
import { EcoCashUIRenderer, determineEcoCashComponent } from "../components/EcoCashUIRenderer";
import { 
  PinVerificationCard,
  BalanceCheckCard,
  BillPaymentCard,
  MoneyTransferCard,
  AirtimePurchaseCard 
} from "../components/ecocash";

console.log("🚀 [FRONTEND] Loading EcoCash page component...");

export default function EcoCashPage() {
  console.log("🔧 [FRONTEND] Initializing EcoCash page state...");
  
  const [themeColor] = useState("#00a859"); // EcoCash green
  const [walletBalance, setWalletBalance] = useState("Loading...");
  const [lastTransaction, setLastTransaction] = useState<any>(null);
  const [pin, setPin] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [showUIComponent, setShowUIComponent] = useState<any>(null);

  // Helper function to render UI components based on action type
  const renderEcoCashComponent = (actionType: string, props: any = {}) => {
    console.log(`🎨 [FRONTEND] Rendering UI component for action: ${actionType}`);
    
    switch (actionType) {
      case 'verify_pin':
        return (
          <PinVerificationCard
            phoneNumber={props.phoneNumber || phoneNumber}
            onVerify={async (phone: string, pin: string) => {
              console.log(`🔐 [UI COMPONENT] PIN verification requested for ${phone}`);
              const isValid = pin === "1234"; // Mock validation
              if (isValid) {
                setPhoneNumber(phone);
                setPin(pin);
              }
              return isValid ? "PIN verified successfully" : "Invalid PIN";
            }}
            onCancel={() => setShowUIComponent(null)}
          />
        );
      
      case 'check_balance':
        return (
          <BalanceCheckCard
            phoneNumber={props.phoneNumber || phoneNumber}
            onCheckBalance={async (phone: string) => {
              console.log(`💰 [UI COMPONENT] Balance check requested for ${phone}`);
              const mockBalance = "$23.50";
              setWalletBalance(mockBalance);
              setPhoneNumber(phone);
              return `Current balance: ${mockBalance}`;
            }}
            onCancel={() => setShowUIComponent(null)}
          />
        );
      
      case 'pay_bill':
        return (
          <BillPaymentCard
            phoneNumber={props.phoneNumber || phoneNumber}
            billerCode={props.billerCode}
            amount={props.amount}
            onPayBill={async (_phone: string, biller: string, amount: string) => {
              console.log(`💳 [UI COMPONENT] Bill payment requested - ${biller}: $${amount}`);
              const transaction = {
                type: "Bill Payment",
                biller: biller,
                amount: amount,
                timestamp: new Date().toISOString(),
                status: "SUCCESS"
              };
              setLastTransaction(transaction);
              return `Successfully paid $${amount} to ${biller}`;
            }}
            onCancel={() => setShowUIComponent(null)}
          />
        );
      
      case 'send_money':
        return (
          <MoneyTransferCard
            senderPhone={props.senderPhone || phoneNumber}
            receiverPhone={props.receiverPhone}
            amount={props.amount}
            onSendMoney={async (from: string, to: string, amount: string) => {
              console.log(`💸 [UI COMPONENT] Money transfer requested - ${from} → ${to}: $${amount}`);
              const transaction = {
                type: "Money Transfer",
                receiver: to,
                amount: amount,
                timestamp: new Date().toISOString(),
                status: "SUCCESS"
              };
              setLastTransaction(transaction);
              return `Successfully sent $${amount} to ${to}`;
            }}
            onCancel={() => setShowUIComponent(null)}
          />
        );
      
      case 'buy_airtime':
        return (
          <AirtimePurchaseCard
            phoneNumber={props.phoneNumber || phoneNumber}
            amount={props.amount}
            network={props.network}
            onBuyAirtime={async (_phone: string, amount: string, network: string) => {
              console.log(`📱 [UI COMPONENT] Airtime purchase requested - ${network}: $${amount}`);
              const transaction = {
                type: "Airtime Purchase",
                network: network,
                amount: amount,
                timestamp: new Date().toISOString(),
                status: "SUCCESS"
              };
              setLastTransaction(transaction);
              return `Successfully bought $${amount} ${network} airtime`;
            }}
            onCancel={() => setShowUIComponent(null)}
          />
        );
      
      default:
        return null;
    }
  };

  // Suppress unused variable warnings for now
  console.log("📝 [FRONTEND] Current state:", { themeColor, pin, showUIComponent });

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
      { name: "phone", type: "string", required: false },
      { name: "pin", type: "string", required: false }
    ],
    handler: ({ phone, pin }) => {
      console.log(`🔐 [FRONTEND ACTION] verify_pin called for phone: ${phone || 'not provided'}`);
      
      // If both phone and pin are provided, do direct verification
      if (phone && pin) {
        console.log(`📝 [FRONTEND ACTION] Direct PIN verification`);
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
      } else {
        // Show interactive UI component for PIN entry
        console.log(`🎨 [FRONTEND ACTION] Showing PIN verification UI`);
        const component = renderEcoCashComponent('verify_pin', { phoneNumber: phone });
        setShowUIComponent(component);
        return "Please enter your phone number and PIN in the form that appeared.";
      }
    },
  });

  useCopilotAction({
    name: "check_balance",
    parameters: [
      { name: "phone", type: "string", required: false }
    ],
    handler: ({ phone }) => {
      console.log(`💰 [FRONTEND ACTION] check_balance called for phone: ${phone || 'not provided'}`);
      
      if (phone) {
        console.log(`� [FRONTEND ACTION] Direct balance check`);
        const mockBalance = "$23.50";
        setWalletBalance(mockBalance);
        setPhoneNumber(phone);
        const result = `Current balance for ${phone}: ${mockBalance}`;
        console.log(`✅ [FRONTEND ACTION] Balance retrieved: ${mockBalance}`);
        return result;
      } else {
        // Show interactive UI component for balance check
        console.log(`🎨 [FRONTEND ACTION] Showing balance check UI`);
        const component = renderEcoCashComponent('check_balance', { phoneNumber: phoneNumber });
        setShowUIComponent(component);
        return "Please enter your phone number to check your balance.";
      }
    },
  });

  useCopilotAction({
    name: "pay_bill",
    parameters: [
      { name: "phone", type: "string", required: false },
      { name: "biller_code", type: "string", required: false },
      { name: "amount", type: "string", required: false }
    ],
    handler: ({ phone, biller_code, amount }) => {
      console.log(`💳 [FRONTEND ACTION] pay_bill called - phone: ${phone || 'not provided'}, biller: ${biller_code || 'not provided'}, amount: ${amount || 'not provided'}`);
      
      if (phone && biller_code && amount) {
        console.log(`� [FRONTEND ACTION] Direct bill payment`);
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
        return result;
      } else {
        // Show interactive UI component for bill payment
        console.log(`🎨 [FRONTEND ACTION] Showing bill payment UI`);
        const component = renderEcoCashComponent('pay_bill', { 
          phoneNumber: phone || phoneNumber,
          billerCode: biller_code,
          amount: amount 
        });
        setShowUIComponent(component);
        return "Please select your biller and enter the payment details.";
      }
    },
  });

  useCopilotAction({
    name: "send_money",
    parameters: [
      { name: "sender_phone", type: "string", required: false },
      { name: "receiver_phone", type: "string", required: false },
      { name: "amount", type: "string", required: false }
    ],
    handler: ({ sender_phone, receiver_phone, amount }) => {
      console.log(`💸 [FRONTEND ACTION] send_money called - from: ${sender_phone || 'not provided'} to: ${receiver_phone || 'not provided'}, amount: ${amount || 'not provided'}`);
      
      if (sender_phone && receiver_phone && amount) {
        console.log(`� [FRONTEND ACTION] Direct money transfer`);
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
        return result;
      } else {
        // Show interactive UI component for money transfer
        console.log(`🎨 [FRONTEND ACTION] Showing money transfer UI`);
        const component = renderEcoCashComponent('send_money', { 
          senderPhone: sender_phone || phoneNumber,
          receiverPhone: receiver_phone,
          amount: amount 
        });
        setShowUIComponent(component);
        return "Please enter the recipient's phone number and transfer amount.";
      }
    },
  });

  useCopilotAction({
    name: "buy_airtime",
    parameters: [
      { name: "phone", type: "string", required: false },
      { name: "amount", type: "string", required: false },
      { name: "network", type: "string", required: false }
    ],
    handler: ({ phone, amount, network = "Econet" }) => {
      console.log(`📱 [FRONTEND ACTION] buy_airtime called - phone: ${phone || 'not provided'}, amount: ${amount || 'not provided'}, network: ${network}`);
      
      if (phone && amount) {
        console.log(`� [FRONTEND ACTION] Direct airtime purchase`);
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
        return result;
      } else {
        // Show interactive UI component for airtime purchase
        console.log(`🎨 [FRONTEND ACTION] Showing airtime purchase UI`);
        const component = renderEcoCashComponent('buy_airtime', { 
          phoneNumber: phone || phoneNumber,
          amount: amount,
          network: network 
        });
        setShowUIComponent(component);
        return "Please select the network and enter the airtime amount you'd like to purchase.";
      }
    },
  });

  console.log("✅ [FRONTEND] All CopilotKit actions registered successfully");
  console.log("🎨 [FRONTEND] Rendering EcoCash UI...");

  return (
    <main style={{ "--copilot-kit-primary-color": themeColor } as any}>
      <div className="h-screen flex bg-gray-50">
        {/* Interactive UI Component Panel */}
        {showUIComponent && (
          <div className="w-1/2 p-6 bg-white border-r border-gray-200 flex items-center justify-center">
            <div className="w-full max-w-md">
              {showUIComponent}
            </div>
          </div>
        )}
        
        {/* Chat Interface */}
        <div className={`${showUIComponent ? 'w-1/2' : 'w-full'} flex flex-col`}>
          <CopilotChat
            labels={{
              title: "🤖 EcoCash Assistant",
              initial: "👋 Welcome to EcoCash AI Assistant!\n\nI can help you with:\n• Balance checks\n• PIN verification\n• Bill payments\n• Money transfers\n• Airtime purchases\n\nWhat would you like to do today?"
            }}
          />
        </div>
      </div>
    </main>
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
