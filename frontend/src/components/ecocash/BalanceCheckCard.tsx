import React, { useState } from 'react';

interface BalanceCheckProps {
  phoneNumber?: string;
  onCheckBalance: (phone: string) => Promise<string>;
  onCancel?: () => void;
}

export function BalanceCheckCard({ phoneNumber, onCheckBalance, onCancel }: BalanceCheckProps) {
  const [phone, setPhone] = useState(phoneNumber || '');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ balance: string; currency: string; phone: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCheck = async () => {
    if (!phone.trim()) {
      setError('Please enter a phone number');
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      const response = await onCheckBalance(phone);
      // Parse the response to extract balance information
      const balanceMatch = response.match(/\$?([\d.,]+)/);
      const balance = balanceMatch ? balanceMatch[1] : '0.00';
      
      setResult({
        balance,
        currency: 'USD',
        phone
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Balance check failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isLoading) {
      handleCheck();
    }
  };

  if (result) {
    return (
      <div className="bg-white rounded-xl shadow-lg border-2 border-green-200 p-6 max-w-md mx-auto">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">💰</span>
          </div>
          <h3 className="text-xl font-bold text-green-800 mb-2">Current Balance</h3>
          
          <div className="bg-green-50 rounded-lg p-4 mb-4">
            <div className="text-3xl font-black text-green-700 mb-1">
              ${result.balance} {result.currency}
            </div>
            <div className="text-sm text-green-600">
              Available Balance
            </div>
          </div>

          <div className="text-sm text-gray-600 mb-4">
            <div className="flex items-center justify-center">
              <span className="mr-2">📱</span>
              {result.phone}
            </div>
          </div>

          <div className="text-xs text-gray-500">
            Balance updated just now
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border-2 border-blue-200 p-6 max-w-md mx-auto">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">💳</span>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Check Balance</h3>
        <p className="text-gray-600">Enter your phone number to check your wallet balance</p>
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
            onKeyPress={handleKeyPress}
            placeholder="e.g., 774222309"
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
            onClick={handleCheck}
            disabled={isLoading || !phone.trim()}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Checking...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <span className="mr-2">💰</span>
                Check Balance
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
          🔒 Secure balance inquiry
        </div>
      </div>
    </div>
  );
}
