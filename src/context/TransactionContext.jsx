import React, { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import { supabase } from '../lib/supabase';
import { calculateInterest } from '../constants';


// Dynamic transaction status calculator
const getDynamicStatus = (dbTransaction) => {
  if (dbTransaction.status === 'Paid') return 'Paid';

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const dueDate = new Date(dbTransaction.due_date);

  if (dueDate < today) return 'Overdue';
  return 'Pending';
};
// ✅ Auto-generate a fallback due date if missing
const getSafeDueDate = (startDate, interestPeriod) => {
  if (!startDate) return null;
  const date = new Date(startDate);

  switch (interestPeriod) {
    case "Daily":
      date.setDate(date.getDate() + 1);
      break;
    case "Weekly":
      date.setDate(date.getDate() + 7);
      break;
    case "Monthly":
      date.setMonth(date.getMonth() + 1);
      break;
    case "Yearly":
      date.setFullYear(date.getFullYear() + 1);
      break;
    default:
      date.setDate(date.getDate() + 30); // default 30 days later
  }

  return date.toISOString().split("T")[0];
};







// Convert DB snake_case → JS camelCase
const fromSupabase = (transaction) => {
  const dynamicStatus = getDynamicStatus({
    status: transaction.status,
    due_date: transaction.due_date,
  });

  return {
    id: transaction.id,
    borrowerName: transaction.borrower_name,
    borrowerPhone: transaction.borrower_phone,
    amount: transaction.amount,
    interestRate: transaction.interest_rate,
    interestPeriod: transaction.interest_period,
    interestType: transaction.interest_type,
    startDate: transaction.start_date,
    dueDate: transaction.due_date,

    paymentType: transaction.payment_type,
    status: dynamicStatus,
    notes: transaction.notes,
    borrowerPhotoUrl: transaction.borrower_photo_url,
    payments: transaction.payments
      ? transaction.payments.map((p) => ({
        id: p.id,
        date: p.date,
        amount: p.amount,
      }))
      : [],
  };
};

// Convert JS camelCase → DB snake_case
const toSupabase = (transactionData, userId) => ({
  user_id: userId,
  borrower_name: transactionData.borrowerName,
  borrower_phone: transactionData.borrowerPhone,
  amount: transactionData.amount,
  interest_rate: transactionData.interestRate,
  interest_period: transactionData.interestPeriod,
  interest_type: transactionData.interestType,
  start_date: transactionData.startDate,
  due_date:  transactionData.dueDate,
  payment_type: transactionData.paymentType,
  status: transactionData.status,
  notes: transactionData.notes,
  borrower_photo_url: transactionData.borrowerPhotoUrl,
});

export const TransactionContext = createContext(undefined);

export const TransactionProvider = ({ children, session }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = session?.user;

  // Fetch transactions
  const fetchTransactions = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*, payments(*)')
        .eq('user_id', user.id)
        .order('start_date', { ascending: false });

      if (error) {
        console.error('Error fetching transactions:', error);
        throw error;
      }

      if (data) {
        setTransactions(data.map(fromSupabase));
      }
    } catch (error) {
      console.error('An error occurred while fetching transactions:', error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  // Add new transaction
  const addTransaction = useCallback(
    async (transactionData) => {
      if (!user) return;

      const newTransactionData = { ...transactionData, status: 'Pending' };
      const supabaseTransaction = toSupabase(newTransactionData, user.id);

      const { data, error } = await supabase
        .from('transactions')
        .insert(supabaseTransaction)
        .select()
        .single();

      if (error) {
        console.error('Error adding transaction:', error);
        throw error;
      }

      if (data) {
        const newTx = fromSupabase({ ...data, payments: [] });
        setTransactions((prev) => [newTx, ...prev]);
      }
    },
    [user]
  );

  // Update existing transaction
  const updateTransaction = useCallback(
    async (updatedTransaction) => {
      if (!user) return;
      const { id, payments, ...rest } = updatedTransaction;
      const supabaseTransaction = toSupabase(rest, user.id);

      const { data, error } = await supabase
        .from('transactions')
        .update(supabaseTransaction)
        .eq('id', id)
        .select('*, payments(*)')
        .single();

      if (error) {
        console.error('Error updating transaction:', error);
        throw error;
      }

      if (data) {
        setTransactions((prev) =>
          prev.map((t) => (t.id === id ? fromSupabase(data) : t))
        );
      }
    },
    [user]
  );

  // Get single transaction by ID
  const getTransactionById = useCallback(
    (id) => transactions.find((t) => t.id === id),
    [transactions]
  );

  // Add new payment
  const addPayment = useCallback(
    async (transactionId, paymentData) => {
      if (!user) return;

      const originalTransaction = transactions.find((t) => t.id === transactionId);
      if (!originalTransaction) return;

      const tempPaymentId = `temp_${Date.now()}`;
      const newPaymentForState = { id: tempPaymentId, ...paymentData };

      // Optimistic UI update
      setTransactions((prev) =>
        prev.map((t) => {
          if (t.id === transactionId) {
            const updatedPayments = [...t.payments, newPaymentForState];
            const totalPaid = updatedPayments.reduce((sum, p) => sum + p.amount, 0);
            const interest = calculateInterest(t);
            const newStatus =
              totalPaid >= t.amount + interest ? 'Paid' : t.status;
            return { ...t, payments: updatedPayments, status: newStatus };
          }
          return t;
        })
      );

      try {
        const newPaymentForDb = {
          ...paymentData,
          transaction_id: transactionId,
          user_id: user.id,
        };

        const { error: paymentError } = await supabase
          .from('payments')
          .insert(newPaymentForDb);

        if (paymentError) throw paymentError;

        const totalPaid =
          originalTransaction.payments.reduce((sum, p) => sum + p.amount, 0) +
          paymentData.amount;
        const interest = calculateInterest(originalTransaction);

        if (
          totalPaid >= originalTransaction.amount + interest &&
          originalTransaction.status !== 'Paid'
        ) {
          const { error: updateError } = await supabase
            .from('transactions')
            .update({ status: 'Paid' })
            .eq('id', transactionId);
          if (updateError)
            console.error('Error updating transaction status:', updateError);
        }

        // Refresh from DB
        await fetchTransactions();
      } catch (error) {
        console.error('Failed to add payment, reverting state:', error);
        setTransactions((prev) =>
          prev.map((t) => (t.id === transactionId ? originalTransaction : t))
        );
        throw error;
      }
    },
    [user, transactions, fetchTransactions]
  );

  const contextValue = useMemo(
    () => ({
      transactions,
      loading,
      user,
      addTransaction,
      updateTransaction,
      getTransactionById,
      addPayment,
    }),
    [
      transactions,
      loading,
      user,
      addTransaction,
      updateTransaction,
      getTransactionById,
      addPayment,
    ]
  );

  return (
    <TransactionContext.Provider value={contextValue}>
      {children}
    </TransactionContext.Provider>
  );
};
