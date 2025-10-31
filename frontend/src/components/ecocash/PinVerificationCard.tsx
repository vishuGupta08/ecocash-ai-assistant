import React, { useState } from 'react';

interface PinVerificationProps {
  phoneNumber?: string;
  onVerify: (phone: string, pin: string) => Promise<string>;
  onCancel?: () => void;
}

export function PinVerificationCard({ phoneNumber, onVerify, onCancel }: PinVerificationProps) {
  const [phone, setPhone] = useState(phoneNumber || '');
  const [pin, setPin] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleVerify = async () => {
    if (!phone.trim()) {
      setError('Please enter a phone number');
      return;
    }
    if (!pin.trim() || pin.length < 4) {
      setError('Please enter a valid PIN (minimum 4 digits)');
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      const response = await onVerify(phone, pin);
      setResult(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'PIN verification failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !isLoading) {
      handleVerify();
    }
  };

  if (result) {
    return (
      <div className="bg-white rounded-xl shadow-lg border-2 border-green-200 p-6 max-w-md mx-auto">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">✅</span>
          </div>
          <h3 className="text-xl font-bold text-green-800 mb-2">PIN Verified!</h3>
          <p className="text-green-600 mb-4">{result}</p>
          <div className="text-sm text-gray-500">
            Phone: {phone}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg border-2 border-blue-200 p-6 max-w-md mx-auto">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">🔐</span>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">PIN Verification</h3>
        <p className="text-gray-600">Enter your phone number and PIN to verify</p>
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

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            PIN
          </label>
          <input
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter your 4-digit PIN"
            maxLength={6}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors font-mono text-lg tracking-widest"
            disabled={isLoading}
          />
          <div className="text-xs text-gray-500 mt-1">
            • • • • (Your PIN will be hidden)
          </div>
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
            onClick={handleVerify}
            disabled={isLoading || !phone.trim() || !pin.trim()}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Verifying...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <span className="mr-2">🔓</span>
                Verify PIN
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
          🔒 Your PIN is encrypted and secure
        </div>
      </div>
    </div>
  );
}
