# EcoCash Generative UI Components

This document explains how to integrate the rich, interactive EcoCash UI components with your AI agent using CopilotKit's generative UI system.

## Overview

The EcoCash Generative UI system provides rich, interactive components that automatically render based on agent responses and user intents. Instead of plain text responses, users get interactive UI elements with password masking, validation, loading states, and success animations.

## Available Components

### 1. PinVerificationCard
**When to use**: When the agent needs to verify the user's EcoCash PIN
- Interactive PIN entry with password dot masking
- Real-time validation and error handling
- Loading states during verification

```tsx
<PinVerificationCard
  title="Verify Your PIN"
  subtitle="Enter your 4-digit EcoCash PIN"
  onVerifyPin={async (pin) => await agentAction('verify_pin', pin)}
  onCancel={() => cancelOperation()}
/>
```

### 2. BalanceCheckCard
**When to use**: When the agent offers to check account balance
- Phone number input with validation
- Formatted balance display with currency
- Real-time balance fetching with loading states

```tsx
<BalanceCheckCard
  phoneNumber="774222309"
  onCheckBalance={async (phone) => await agentAction('check_balance', phone)}
  onCancel={() => cancelOperation()}
/>
```

### 3. BillPaymentCard
**When to use**: When the agent helps pay bills
- Popular biller selection grid (ZESA, City Council, etc.)
- Custom biller entry option
- Amount input with validation
- Transaction success display

```tsx
<BillPaymentCard
  phoneNumber="774222309"
  billerCode="ZESA"
  amount="50.00"
  onPayBill={async (phone, biller, amount) => await agentAction('pay_bill', phone, biller, amount)}
  onCancel={() => cancelOperation()}
/>
```

### 4. MoneyTransferCard
**When to use**: When the agent facilitates money transfers
- Dual phone number inputs (from/to)
- Transfer amount with validation
- Transfer confirmation flow
- Success display with transaction details

```tsx
<MoneyTransferCard
  fromPhone="774222309"
  toPhone="773456789"
  amount="25.00"
  onTransferMoney={async (from, to, amount) => await agentAction('transfer_money', from, to, amount)}
  onCancel={() => cancelOperation()}
/>
```

### 5. AirtimePurchaseCard
**When to use**: When the agent helps buy airtime
- Network selection (Econet, NetOne, Telecel)
- Quick amount buttons ($1, $2, $5, $10, $20, $50)
- Custom amount input
- Purchase confirmation with network details

```tsx
<AirtimePurchaseCard
  phoneNumber="774222309"
  amount="10.00"
  network="Econet"
  onBuyAirtime={async (phone, amount, network) => await agentAction('buy_airtime', phone, amount, network)}
  onCancel={() => cancelOperation()}
/>
```

## Integration with CopilotKit

### Step 1: Import the Components

```tsx
import { EcoCashUIRenderer, determineEcoCashComponent, useEcoCashUI } from '@/components/EcoCashUIRenderer';
```

### Step 2: Set Up the Renderer Hook

```tsx
function ChatInterface() {
  const { renderEcoCashComponent } = useEcoCashUI();
  
  // Your existing CopilotKit setup...
}
```

### Step 3: Integrate with Agent Responses

```tsx
// In your message handling logic
const handleAgentResponse = (response: string, context?: any) => {
  // Check if response should trigger an EcoCash UI component
  const component = renderEcoCashComponent(response, context);
  
  if (component) {
    // Render the interactive component instead of plain text
    return component;
  }
  
  // Fall back to regular text response
  return <div>{response}</div>;
};
```

### Step 4: Connect to Agent Actions

```tsx
const agentActionHandler = async (action: string, ...args: any[]) => {
  // Connect to your Agno agent backend
  const response = await fetch('/api/agent/action', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action, args })
  });
  
  return await response.json();
};
```

## Automatic Component Detection

The system automatically detects when to show components based on agent responses:

### Detection Patterns

- **PIN Verification**: "Please enter your PIN", "Verify your PIN", "PIN required"
- **Balance Check**: "Check your balance", "Show balance", "What's your balance"
- **Bill Payment**: "Pay your bill", "Bill payment", "Pay ZESA bill"
- **Money Transfer**: "Transfer money", "Send money", "Transfer to another number"
- **Airtime Purchase**: "Buy airtime", "Purchase airtime", "Top up airtime"

### Advanced Usage

```tsx
// Manual component triggering
const triggerComponent = (type: EcoCashComponentType, props: any) => {
  return (
    <EcoCashUIRenderer
      componentType={type}
      props={props}
      onAction={agentActionHandler}
      onCancel={() => console.log('User cancelled')}
    />
  );
};

// Example: Trigger PIN verification
triggerComponent('pin-verification', {
  title: 'Secure Access Required',
  subtitle: 'Please verify your identity'
});
```

## Component Features

### Universal Features (All Components)
- ✅ Loading states with spinners
- ✅ Error handling with user-friendly messages
- ✅ Success states with confirmation details
- ✅ Responsive design (mobile-first)
- ✅ Accessibility support
- ✅ Cancel/back navigation
- ✅ Real-time validation

### Security Features
- 🔒 PIN masking with password dots
- 🔒 Input sanitization
- 🔒 Secure transmission indicators
- 🔒 Transaction ID generation

### UX Features
- 🎨 Modern, clean design with Tailwind CSS
- 🎨 Consistent color scheme and spacing
- 🎨 Intuitive icons and visual cues
- 🎨 Smooth transitions and animations
- 🎨 Quick action buttons for common values

## Integration Example: Complete Flow

```tsx
import { useCopilotChat } from "@copilotkit/react-ui";
import { useEcoCashUI } from "@/components/EcoCashUIRenderer";

function EcoCashAssistant() {
  const { renderEcoCashComponent } = useEcoCashUI();
  
  const {
    appendMessage,
    messages,
    setMessages,
    isLoading,
    stop,
  } = useCopilotChat({
    id: "ecocash-chat",
    instructions: "You are an EcoCash assistant. Help users with mobile money operations.",
  });

  const renderMessage = (message: any) => {
    // Check if message should trigger EcoCash UI
    const component = renderEcoCashComponent(message.content, message.context);
    
    if (component) {
      return (
        <div className="message-container">
          {message.content && <div className="agent-text">{message.content}</div>}
          <div className="interactive-component">{component}</div>
        </div>
      );
    }
    
    return <div className="message-container">{message.content}</div>;
  };

  return (
    <div className="chat-interface">
      <div className="messages">
        {messages.map((message, index) => (
          <div key={index} className={`message ${message.role}`}>
            {renderMessage(message)}
          </div>
        ))}
      </div>
      {/* Your chat input and controls */}
    </div>
  );
}
```

## Agent Response Examples

### Triggering PIN Verification
**Agent Response**: "To proceed with this transaction, I need to verify your identity. Please enter your 4-digit EcoCash PIN."
**Result**: Renders `PinVerificationCard` with secure PIN entry

### Triggering Balance Check
**Agent Response**: "I can check your account balance for you. Please confirm your phone number."
**Result**: Renders `BalanceCheckCard` with phone input and balance display

### Triggering Bill Payment
**Agent Response**: "I can help you pay your ZESA bill. Please select your biller and enter the amount."
**Result**: Renders `BillPaymentCard` with biller selection and amount input

## Best Practices

1. **Context Preservation**: Pass relevant context from previous conversations to pre-fill form fields
2. **Error Handling**: Always provide clear error messages and recovery options
3. **Loading States**: Show loading indicators for all async operations
4. **Validation**: Validate inputs before submission to provide immediate feedback
5. **Accessibility**: Ensure all components work with screen readers and keyboard navigation
6. **Mobile First**: Design components to work well on mobile devices

## Styling Customization

All components use Tailwind CSS classes and can be customized by:

1. **Theme Override**: Modify the color palette in your Tailwind config
2. **Component Props**: Pass custom CSS classes through props
3. **CSS Variables**: Use CSS custom properties for dynamic theming
4. **Styled Wrapper**: Wrap components in styled containers

```tsx
// Example custom styling
<div className="custom-ecocash-theme">
  <style jsx>{`
    .custom-ecocash-theme {
      --primary-color: #your-brand-color;
      --success-color: #your-success-color;
    }
  `}</style>
  {renderEcoCashComponent(response, context)}
</div>
```

This generative UI system transforms plain text agent responses into rich, interactive experiences that guide users through complex financial operations with confidence and ease.
