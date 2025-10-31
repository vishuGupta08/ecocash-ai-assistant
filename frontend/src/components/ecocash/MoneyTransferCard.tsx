import React, { useState } from 'react';

interface MoneyTransferProps {
  senderPhone?: string;
  receiverPhone?: string;
  amount?: string;
  onSendMoney: (senderPhone: string, receiverPhone: string, amount: string) => Promise<string>;
  onCancel?: () => void;
}

export function MoneyTransferCard({ senderPhone, receiverPhone, amount, onSendMoney, onCancel }: MoneyTransferProps) {
  const [sender, setSender] = useState(senderPhone || '');
  const [receiver, setReceiver] = useState(receiverPhone || '');
  const [transferAmount, setTransferAmount] = useState(amount || '');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ txnId: string; amount: string; sender: string; receiver: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleTransfer = async () => {
    if (!sender.trim()) {
      setError('Please enter sender phone number');
      return;
    }
    if (!receiver.trim()) {
      setError('Please enter receiver phone number');
      return;
    }
    if (sender === receiver) {
      setError('Sender and receiver cannot be the same');
      return;
    }
    if (!transferAmount.trim() || parseFloat(transferAmount) <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    setIsLoading(true);
    setError(null);
    
    try {
      await onSendMoney(sender, receiver, transferAmount);
      
      setResult({
        txnId: Math.random().toString(36).substring(2, 10).toUpperCase(),
        amount: transferAmount,
        sender,
        receiver
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Transfer failed');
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
          <h3 className="text-xl font-bold text-green-800 mb-2">Transfer Successful!</h3>
          
          <div className="bg-green-50 rounded-lg p-4 mb-4 space-y-2">
            <div className="text-2xl font-black text-green-700">
              ${result.amount}
            </div>
            <div className="text-sm text-green-600">
              Transfer completed
            </div>
            <div className="text-xs text-gray-600">
              Transaction ID: {result.txnId}
            </div>
          </div>

          <div className="space-y-2 text-sm text-gray-600 mb-4">
            <div className="flex items-center justify-between bg-gray-50 p-2 rounded">
              <span className="text-gray-500">From:</span>
              <span className="font-medium">{result.sender}</span>
            </div>
            <div className="flex items-center justify-center py-1">
              <span className="text-2xl">⬇️</span>
            </div>
            <div className="flex items-center justify-between bg-gray-50 p-2 rounded">
              <span className="text-gray-500">To:</span>
              <span className="font-medium">{result.receiver}</span>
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
          <span className="text-3xl">💸</span>
        </div>
        <h3 className="text-xl font-bold text-gray-800 mb-2">Send Money</h3>
        <p className="text-gray-600">Transfer money to another EcoCash wallet</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            From (Your Phone Number)
          </label>
          <input
            type="tel"
            value={sender}
            onChange={(e) => setSender(e.target.value)}
            placeholder="e.g., 774222309"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            disabled={isLoading}
          />
        </div>

        <div className="text-center py-2">
          <div className="inline-flex items-center justify-center w-8 h-8 bg-gray-100 rounded-full">
            <span className="text-gray-500">⬇️</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            To (Recipient Phone Number)
          </label>
          <input
            type="tel"
            value={receiver}
            onChange={(e) => setReceiver(e.target.value)}
            placeholder="e.g., 774111222"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amount ($)
          </label>
          <input
            type="number"
            value={transferAmount}
            onChange={(e) => setTransferAmount(e.target.value)}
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
            onClick={handleTransfer}
            disabled={isLoading || !sender.trim() || !receiver.trim() || !transferAmount.trim()}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Sending...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <span className="mr-2">💸</span>
                Send ${transferAmount || '0.00'}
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
          🔒 Secure money transfer
        </div>
      </div>
    </div>
  );
}
