import React, { useState } from 'react';
import { XCircle, DollarSign, CreditCard, AlertCircle } from 'lucide-react';
import Button from '../Button';
import { useTransactions } from '../../hooks/useTransactions';

/**
 * PaymentForm component
 * Form for making payments for completed gigs
 * @param {Object} props - Component props
 * @param {Object} props.gig - Gig object
 * @param {Function} props.onClose - Function to call when closing the form
 * @param {Function} props.onSuccess - Function to call when payment is successful
 */
const PaymentForm = ({ gig, onClose, onSuccess }) => {
  const { calculateFee, createTransaction } = useTransactions();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');

  if (!gig) return null;

  const { amount, fee, total } = calculateFee(gig.payment_amount);

  /**
   * Handle payment submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    
    try {
      const result = await createTransaction({
        gig_id: gig.gig_id,
        sender_id: gig.poster_id,
        recipient_id: gig.assigned_user_id,
        amount,
        fee,
        total,
        payment_method: paymentMethod,
        status: 'completed'
      });
      
      if (result.success) {
        onSuccess(result.transaction);
      } else {
        setError(result.error || 'Failed to process payment');
      }
    } catch (err) {
      console.error('Error processing payment:', err);
      setError('An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="glass rounded-lg max-w-md w-full">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-xl font-semibold text-white">Complete Payment</h2>
            <button 
              onClick={onClose}
              className="text-white/70 hover:text-white"
            >
              <XCircle size={20} />
            </button>
          </div>
          
          <div className="mb-6">
            <h3 className="text-white font-medium">{gig.title}</h3>
            <p className="text-white/70 text-sm">
              Payment to {gig.assigned_user?.username || 'Assigned User'}
            </p>
          </div>
          
          <div className="mb-6 p-4 bg-white/5 rounded-lg">
            <div className="flex justify-between mb-2">
              <span className="text-white/70">Gig Amount</span>
              <span className="text-white">${amount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-white/70">Service Fee (5%)</span>
              <span className="text-white">${fee.toFixed(2)}</span>
            </div>
            <div className="border-t border-white/10 my-2"></div>
            <div className="flex justify-between font-medium">
              <span className="text-white">Total</span>
              <span className="text-white">${total.toFixed(2)}</span>
            </div>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-white/70 text-sm mb-1">
                Payment Method
              </label>
              <div className="space-y-2">
                <label className="flex items-center p-3 bg-white/10 border border-white/20 rounded-md cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="mr-2"
                  />
                  <CreditCard size={16} className="mr-2 text-white/70" />
                  <span className="text-white">Credit/Debit Card</span>
                </label>
                
                <label className="flex items-center p-3 bg-white/10 border border-white/20 rounded-md cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="wallet"
                    checked={paymentMethod === 'wallet'}
                    onChange={() => setPaymentMethod('wallet')}
                    className="mr-2"
                  />
                  <DollarSign size={16} className="mr-2 text-white/70" />
                  <span className="text-white">Wallet Balance</span>
                </label>
              </div>
            </div>
            
            <div className="mb-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-md flex items-start">
              <AlertCircle size={16} className="mr-2 text-yellow-300 mt-0.5 flex-shrink-0" />
              <p className="text-yellow-300 text-sm">
                This is a simulated payment for demonstration purposes. No actual payment will be processed.
              </p>
            </div>
            
            {/* Error message */}
            {error && (
              <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-md text-white text-sm">
                {error}
              </div>
            )}
            
            <div className="flex space-x-2">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="w-1/2"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-1/2"
              >
                {isSubmitting ? 'Processing...' : `Pay $${total.toFixed(2)}`}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PaymentForm;

