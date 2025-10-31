import React, { useState } from 'react';

interface BillPaymentProps {
  phoneNumber?: string;
  billerCode?: string;
  amount?: string;
  onPayBill: (phone: string, billerCode: string, amount: string) => Promise<string>;
  onCancel?: () => void;
}

const POPULAR_BILLERS = [
  { code: 'ZESA', name: 'ZESA (Electricity)', icon: '⚡' },
  { code: 'CITY_COUNCIL', name: 'City Council', icon: '🏛️' },
  { code: 'NETONE', name: 'NetOne', icon: '📱' },
  { code: 'ECONET', name: 'Econet', icon: '📱' },
  { code: 'TELECEL', name: 'Telecel', icon: '📱' },
  { code: 'DSTV', name: 'DSTV', icon: '📺' },
];

export function BillPaymentCard({ phoneNumber, billerCode, amount, onPayBill, onCancel }: BillPaymentProps) {
  const [phone, setPhone] = useState(phoneNumber || '');
  const [selectedBiller, setSelectedBiller] = useState(billerCode || '');
  const [customBiller, setCustomBiller] = useState('');
  const [paymentAmount, setPaymentAmount] = useState(amount || '');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ txnId: string; amount: string; biller: string; phone: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

    const handlePayment = async () => {
    if (!phone.trim()) {
      setError('Please enter a phone number');
      return;
    }
    if (!selectedBiller) {
      setError('Please select a biller');
      return;
    }
    if (!paymentAmount.trim() || parseFloat(paymentAmount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      await onPayBill(selectedBiller, phone, paymentAmount);
      
      setResult({
        txnId: Math.random().toString(36).substring(2, 10).toUpperCase(),
        biller: selectedBiller,
        amount: paymentAmount,
        phone: phone
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Payment failed');
    } finally {
      setIsLoading(false);
    }
  };

  if (result) {
    return (
      <div className="bg-white rounded-xl shadow-lg border-2 border-green-200 p-6 max-w-md mx-auto">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">✅</span>
          </div>
          <h3 className="text-xl font-bold text-green-800 mb-2">Payment Successful!</h3>
          
          <div className="bg-green-50 rounded-lg p-4 mb-4 space-y-2">
            <div className="text-2xl font-black text-green-700">
              ${result.amount}
            </div>
            <div className="text-sm text-green-600">
              Paid to {result.biller}
            </div>
            <div className="text-xs text-gray-600">
              Transaction ID: {result.txnId}
            </div>
          </div>

          <div className="text-sm text-gray-600 mb-4">
            <div className="flex items-center justify-center mb-1">
              <span className="mr-2">📱</span>
              From: {result.phone}
            </div>
            <div className="text-xs text-gray-500">
              {new Date().toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border-2 border-blue-200 p-6 max-w-md mx-auto">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">🧾</span>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Pay Bill</h3>
        <p className="text-gray-600">Pay your utility bills and services</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g., 774222309"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Biller
          </label>
          <div className="grid grid-cols-2 gap-2 mb-3">
            {POPULAR_BILLERS.map((biller) => (
              <button
                key={biller.code}
                onClick={() => setSelectedBiller(biller.code)}
                className={`p-3 rounded-lg border-2 transition-colors text-left ${
                  selectedBiller === biller.code
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                disabled={isLoading}
              >
                <div className="flex items-center">
                  <span className="mr-2">{biller.icon}</span>
                  <div>
                    <div className="font-medium text-sm">{biller.name}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
          
          <button
            onClick={() => setSelectedBiller('CUSTOM')}
            className={`w-full p-3 rounded-lg border-2 transition-colors text-left ${
              selectedBiller === 'CUSTOM'
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            disabled={isLoading}
          >
            <div className="flex items-center">
              <span className="mr-2">✏️</span>
              <span className="font-medium">Other / Custom Biller</span>
            </div>
          </button>

          {selectedBiller === 'CUSTOM' && (
            <input
              type="text"
              value={customBiller}
              onChange={(e) => setCustomBiller(e.target.value)}
              placeholder="Enter biller name or code"
              className="w-full mt-2 px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              disabled={isLoading}
            />
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amount ($)
          </label>
          <input
            type="number"
            value={paymentAmount}
            onChange={(e) => setPaymentAmount(e.target.value)}
            placeholder="0.00"
            min="0"
            step="0.01"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            disabled={isLoading}
          />
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <div className="flex items-center">
              <span className="text-red-400 mr-2">⚠️</span>
              <span className="text-red-700 text-sm">{error}</span>
            </div>
          </div>
        )}

        <div className="flex gap-3 pt-2">
          <button
            onClick={handlePayment}
            disabled={isLoading || !phone.trim() || !paymentAmount.trim() || (!selectedBiller || (selectedBiller === 'CUSTOM' && !customBiller.trim()))}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Processing...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <span className="mr-2">💳</span>
                Pay ${paymentAmount || '0.00'}
              </div>
            )}
          </button>

          {onCancel && (
            <button
              onClick={onCancel}
              disabled={isLoading}
              className="px-4 py-3 border-2 border-gray-300 hover:border-gray-400 text-gray-700 font-semibold rounded-lg transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 text-center">
        <div className="text-xs text-gray-500">
          🔒 Secure payment processing
        </div>
      </div>
    </div>
  );
}
