export { PinVerificationCard } from './PinVerificationCard';
export { BalanceCheckCard } from './BalanceCheckCard';
export { BillPaymentCard } from './BillPaymentCard';
export { MoneyTransferCard } from './MoneyTransferCard';
export { AirtimePurchaseCard } from './AirtimePurchaseCard';

// Export component types for integration
export type EcoCashComponentType = 
  | 'pin-verification'
  | 'balance-check'
  | 'bill-payment'
  | 'money-transfer'
  | 'airtime-purchase';

export interface EcoCashComponentProps {
  type: EcoCashComponentType;
  data?: any;
  onAction?: (action: string, ...args: any[]) => Promise<any>;
  onCancel?: () => void;
}
