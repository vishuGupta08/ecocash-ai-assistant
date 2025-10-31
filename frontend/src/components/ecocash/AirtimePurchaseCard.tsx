import React, { useState } from 'react';

interface AirtimePurchaseProps {
  phoneNumber?: string;
  amount?: string;
  network?: string;
  onBuyAirtime: (phone: string, amount: string, network: string) => Promise<string>;
  onCancel?: () => void;
}

const NETWORKS = [
  { code: 'Econet', name: 'Econet Wireless', icon: '📱', color: 'bg-red-500' },
  { code: 'NetOne', name: 'NetOne', icon: '📶', color: 'bg-blue-500' },
  { code: 'Telecel', name: 'Telecel', icon: '📡', color: 'bg-purple-500' },
];

const QUICK_AMOUNTS = ['1', '2', '5', '10', '20', '50'];

export function AirtimePurchaseCard({ phoneNumber, amount, network, onBuyAirtime, onCancel }: AirtimePurchaseProps) {
  const [phone, setPhone] = useState(phoneNumber || '');
  const [selectedNetwork, setSelectedNetwork] = useState(network || 'Econet');
  const [airtimeAmount, setAirtimeAmount] = useState(amount || '');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ txnId: string; amount: string; network: string; phone: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handlePurchase = async () => {
    if (!phone.trim()) {
      setError('Please enter a phone number');
      return;
    }
    if (!selectedNetwork) {
      setError('Please select a network');
      return;
    }
    if (!airtimeAmount.trim() || parseFloat(airtimeAmount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      await onBuyAirtime(phone, airtimeAmount, selectedNetwork);
      
      setResult({
        txnId: Math.random().toString(36).substring(2, 10).toUpperCase(),
        amount: airtimeAmount,
        network: selectedNetwork,
        phone
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Airtime purchase failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAmount = (quickAmount: string) => {
    setAirtimeAmount(quickAmount);
  };

  if (result) {
    const networkInfo = NETWORKS.find(n => n.code === result.network) || NETWORKS[0];
    
    return (
      <div className="bg-white rounded-xl shadow-lg border-2 border-green-200 p-6 max-w-md mx-auto">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">✅</span>
          </div>
          <h3 className="text-xl font-bold text-green-800 mb-2">Airtime Purchased!</h3>
          
          <div className="bg-green-50 rounded-lg p-4 mb-4 space-y-2">
            <div className="text-2xl font-black text-green-700">
              ${result.amount}
            </div>
            <div className="text-sm text-green-600">
              {result.network} Airtime
            </div>
            <div className="text-xs text-gray-600">
              Transaction ID: {result.txnId}
            </div>
          </div>

          <div className="space-y-2 text-sm text-gray-600 mb-4">
            <div className="flex items-center justify-between bg-gray-50 p-2 rounded">
              <span className="text-gray-500">Phone:</span>
              <span className="font-medium">{result.phone}</span>
            </div>
            <div className="flex items-center justify-between bg-gray-50 p-2 rounded">
              <span className="text-gray-500">Network:</span>
              <div className="flex items-center">
                <span className="mr-2">{networkInfo.icon}</span>
                <span className="font-medium">{result.network}</span>
              </div>
            </div>
            <div className="text-xs text-gray-500 text-center mt-3">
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
          <span className="text-3xl">📱</span>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Buy Airtime</h3>
        <p className="text-gray-600">Purchase airtime for any network</p>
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
            Select Network
          </label>
          <div className="grid grid-cols-1 gap-2">
            {NETWORKS.map((networkOption) => (
              <button
                key={networkOption.code}
                onClick={() => setSelectedNetwork(networkOption.code)}
                className={`p-3 rounded-lg border-2 transition-colors text-left ${
                  selectedNetwork === networkOption.code
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                disabled={isLoading}
              >
                <div className="flex items-center">
                  <span className="mr-3">{networkOption.icon}</span>
                  <div>
                    <div className="font-medium">{networkOption.name}</div>
                    <div className="text-xs text-gray-500">{networkOption.code}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amount ($)
          </label>
          
          {/* Quick Amount Buttons */}
          <div className="grid grid-cols-3 gap-2 mb-3">
            {QUICK_AMOUNTS.map((quickAmount) => (
              <button
                key={quickAmount}
                onClick={() => handleQuickAmount(quickAmount)}
                className={`p-2 rounded-lg border-2 transition-colors ${
                  airtimeAmount === quickAmount
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                disabled={isLoading}
              >
                <span className="font-medium">${quickAmount}</span>
              </button>
            ))}
          </div>

          <input
            type="number"
            value={airtimeAmount}
            onChange={(e) => setAirtimeAmount(e.target.value)}
            placeholder="Enter custom amount"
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
            onClick={handlePurchase}
            disabled={isLoading || !phone.trim() || !airtimeAmount.trim() || !selectedNetwork}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Processing...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <span className="mr-2">📱</span>
                Buy ${airtimeAmount || '0.00'} Airtime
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
          🔒 Secure airtime purchase
        </div>
      </div>
    </div>
  );
}
