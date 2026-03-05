import { useContext } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import { supabase } from '../lib/supabase';

export const useTransactions = () => {
  const context = useContext(TransactionContext);
  if (context === undefined) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
};

// ✅ Add this function inside your TransactionContext Provider (next step)
export const addTransactionToDB = async (transactionData) => {

  await supabase
    .from("transactions")
    .insert({
      ...transactionData,
      borrower_photo_url: transactionData.borrower_photo_url // field MUST match DB schema
    });

  const { data, error } = await supabase
    .from('transactions')
    .insert([transactionData])
    .select();

  if (error) {
    console.error("Error adding transaction:", error);
    throw error;
  }

  return data;
};
