import React from 'react';
import { 
  PinVerificationCard,
  BalanceCheckCard,
  BillPaymentCard,
  MoneyTransferCard,
  AirtimePurchaseCard,
  type EcoCashComponentType 
} from './ecocash';

interface EcoCashUIRendererProps {
  componentType: EcoCashComponentType;
  props: any;
  onAction: (action: string, ...args: any[]) => Promise<any>;
  onCancel?: () => void;
}

export function EcoCashUIRenderer({ componentType, props, onAction, onCancel }: EcoCashUIRendererProps) {
  const baseProps = {
    ...props,
    onCancel
  };

  switch (componentType) {
    case 'pin-verification':
      return (
        <PinVerificationCard
          {...baseProps}
          onVerifyPin={async (pin: string) => onAction('verify_pin', pin)}
        />
      );
    
    case 'balance-check':
      return (
        <BalanceCheckCard
          {...baseProps}
          onCheckBalance={async (phone: string) => onAction('check_balance', phone)}
        />
      );
    
    case 'bill-payment':
      return (
        <BillPaymentCard
          {...baseProps}
          onPayBill={async (biller: string, phone: string, amount: string) => 
            onAction('pay_bill', biller, phone, amount)
          }
        />
      );
    
    case 'money-transfer':
      return (
        <MoneyTransferCard
          {...baseProps}
          onTransferMoney={async (fromPhone: string, toPhone: string, amount: string) =>
            onAction('transfer_money', fromPhone, toPhone, amount)
          }
        />
      );
    
    case 'airtime-purchase':
      return (
        <AirtimePurchaseCard
          {...baseProps}
          onBuyAirtime={async (phone: string, amount: string, network: string) =>
            onAction('buy_airtime', phone, amount, network)
          }
        />
      );
    
    default:
      return (
        <div className="bg-gray-100 rounded-lg p-4 text-center">
          <span className="text-gray-500">Unknown component type: {componentType}</span>
        </div>
      );
  }
}

// Helper function to determine which component to render based on agent intent
export function determineEcoCashComponent(agentResponse: string, context?: any): {
  componentType: EcoCashComponentType;
  props: any;
} | null {
  const response = agentResponse.toLowerCase();
  
  // PIN verification patterns
  if (response.includes('pin') && (response.includes('verify') || response.includes('enter'))) {
    return {
      componentType: 'pin-verification',
      props: {
        title: context?.title || 'Verify Your PIN',
        subtitle: context?.subtitle || 'Please enter your 4-digit EcoCash PIN'
      }
    };
  }
  
  // Balance check patterns
  if (response.includes('balance') && (response.includes('check') || response.includes('show'))) {
    return {
      componentType: 'balance-check',
      props: {
        phoneNumber: context?.phoneNumber || ''
      }
    };
  }
  
  // Bill payment patterns
  if (response.includes('bill') && (response.includes('pay') || response.includes('payment'))) {
    return {
      componentType: 'bill-payment',
      props: {
        phoneNumber: context?.phoneNumber || '',
        biller: context?.biller || '',
        amount: context?.amount || ''
      }
    };
  }
  
  // Money transfer patterns
  if ((response.includes('transfer') || response.includes('send')) && response.includes('money')) {
    return {
      componentType: 'money-transfer',
      props: {
        fromPhone: context?.fromPhone || '',
        toPhone: context?.toPhone || '',
        amount: context?.amount || ''
      }
    };
  }
  
  // Airtime purchase patterns
  if (response.includes('airtime') && (response.includes('buy') || response.includes('purchase'))) {
    return {
      componentType: 'airtime-purchase',
      props: {
        phoneNumber: context?.phoneNumber || '',
        amount: context?.amount || '',
        network: context?.network || ''
      }
    };
  }
  
  return null;
}

// Example usage hook for CopilotKit integration
export function useEcoCashUI() {
  const renderEcoCashComponent = (agentResponse: string, context?: any) => {
    const componentInfo = determineEcoCashComponent(agentResponse, context);
    
    if (!componentInfo) {
      return null;
    }
    
    return (
      <EcoCashUIRenderer
        componentType={componentInfo.componentType}
        props={componentInfo.props}
        onAction={async (action: string, ...args: any[]) => {
          // This would connect to your agent backend
          console.log(`Executing action: ${action}`, args);
          // Return mock response for now
          return `Action ${action} completed successfully`;
        }}
        onCancel={() => {
          console.log('User cancelled operation');
        }}
      />
    );
  };
  
  return { renderEcoCashComponent };
}
