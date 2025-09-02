import React from 'react';
import { ArrowUpRight, ArrowDownLeft, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

/**
 * TransactionHistory component
 * Displays a list of transactions
 * @param {Object} props - Component props
 * @param {Array} props.transactions - List of transactions
 * @param {string} props.userId - Current user ID
 */
const TransactionHistory = ({ transactions = [], userId }) => {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="text-center text-white/50 py-8">
        No transactions yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {transactions.map(transaction => {
        const isSender = transaction.sender_id === userId;
        const isRecipient = transaction.recipient_id === userId;
        
        return (
          <div 
            key={transaction.transaction_id} 
            className="p-3 glass rounded-lg"
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center">
                {isSender ? (
                  <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center mr-3">
                    <ArrowUpRight size={16} className="text-red-300" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center mr-3">
                    <ArrowDownLeft size={16} className="text-green-300" />
                  </div>
                )}
                <div>
                  <div className="text-white font-medium">
                    {isSender ? 'Sent to ' : 'Received from '}
                    {isSender 
                      ? transaction.recipient?.username || 'Unknown' 
                      : transaction.sender?.username || 'Unknown'
                    }
                  </div>
                  <div className="text-white/50 text-xs">
                    {transaction.gig ? `Gig: ${transaction.gig.title}` : 'Payment'}
                  </div>
                </div>
              </div>
              <div className={`text-right ${isSender ? 'text-red-300' : 'text-green-300'}`}>
                <div className="font-medium">
                  {isSender ? '-' : '+'}${transaction.amount.toFixed(2)}
                </div>
                {isSender && (
                  <div className="text-white/50 text-xs">
                    Fee: ${transaction.fee.toFixed(2)}
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center text-white/50 text-xs">
              <Clock size={12} className="mr-1" />
              {formatDistanceToNow(new Date(transaction.timestamp))} ago
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TransactionHistory;

