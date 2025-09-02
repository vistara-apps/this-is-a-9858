import { useState } from 'react';
import { useAuth } from './useAuth';
import supabaseService from '../services/supabaseService';

/**
 * Hook to use transaction-related functionality
 * @returns {Object} - Transaction-related functions and state
 */
export const useTransactions = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Load user transactions
   */
  const loadUserTransactions = async () => {
    if (!user) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const transactionsData = await supabaseService.transaction.getUserTransactions(user.user_id);
      setTransactions(transactionsData);
    } catch (err) {
      console.error('Error loading transactions:', err);
      setError('Failed to load transactions');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Create a transaction for a completed gig
   * @param {Object} transactionData - Transaction data
   * @returns {Promise} - Promise that resolves to the created transaction
   */
  const createTransaction = async (transactionData) => {
    if (!user) return { success: false, error: 'Not authenticated' };
    
    try {
      const transaction = await supabaseService.transaction.createTransaction({
        ...transactionData,
        timestamp: new Date().toISOString()
      });
      
      // Reload transactions
      loadUserTransactions();
      
      return { success: true, transaction };
    } catch (err) {
      console.error('Error creating transaction:', err);
      return { success: false, error: err.message || 'Failed to create transaction' };
    }
  };

  /**
   * Calculate transaction fee
   * @param {number} amount - Transaction amount
   * @param {number} feePercentage - Fee percentage (default: 5%)
   * @returns {Object} - Object containing amount, fee, and total
   */
  const calculateFee = (amount, feePercentage = 5) => {
    return supabaseService.transaction.calculateFee(amount, feePercentage);
  };

  /**
   * Get sent transactions
   * @returns {Array} - Transactions sent by the user
   */
  const getSentTransactions = () => {
    if (!user) return [];
    return transactions.filter(tx => tx.sender_id === user.user_id);
  };

  /**
   * Get received transactions
   * @returns {Array} - Transactions received by the user
   */
  const getReceivedTransactions = () => {
    if (!user) return [];
    return transactions.filter(tx => tx.recipient_id === user.user_id);
  };

  /**
   * Get transaction by ID
   * @param {string} transactionId - Transaction ID
   * @returns {Object|null} - Transaction object or null if not found
   */
  const getTransactionById = (transactionId) => {
    return transactions.find(tx => tx.transaction_id === transactionId) || null;
  };

  /**
   * Get transactions for a gig
   * @param {string} gigId - Gig ID
   * @returns {Array} - Transactions for the gig
   */
  const getTransactionsForGig = (gigId) => {
    return transactions.filter(tx => tx.gig_id === gigId);
  };

  /**
   * Get total amount sent
   * @returns {number} - Total amount sent
   */
  const getTotalAmountSent = () => {
    return getSentTransactions().reduce((total, tx) => total + tx.amount, 0);
  };

  /**
   * Get total amount received
   * @returns {number} - Total amount received
   */
  const getTotalAmountReceived = () => {
    return getReceivedTransactions().reduce((total, tx) => total + tx.amount, 0);
  };

  /**
   * Get total fees paid
   * @returns {number} - Total fees paid
   */
  const getTotalFeesPaid = () => {
    return getSentTransactions().reduce((total, tx) => total + tx.fee, 0);
  };

  return {
    transactions,
    loading,
    error,
    loadUserTransactions,
    createTransaction,
    calculateFee,
    getSentTransactions,
    getReceivedTransactions,
    getTransactionById,
    getTransactionsForGig,
    getTotalAmountSent,
    getTotalAmountReceived,
    getTotalFeesPaid
  };
};

