import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { supabase } from './lib/supabase';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import TransactionList from './components/TransactionList';
import AddTransaction from './components/AddTransaction';
import TransactionDetail from './components/TransactionDetail';
import EditTransaction from './components/EditTransaction';
import Reports from './components/Reports';
import Settings from './components/Settings';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import Profile from './components/Profile';
import { TransactionProvider } from './context/TransactionContext';
import { ProfileProvider } from './context/ProfileContext';
import OverdueTransactions from './components/OverdueTransactions';

const AppContent = () => {
  const location = useLocation();
  const isDetailPage = location.pathname.startsWith('/transaction/');
  const isEditPage = location.pathname.endsWith('/edit');

  const showHeader = !isDetailPage && !isEditPage;
  const showBottomNav = !isDetailPage && !isEditPage;

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      {showHeader && <Header />}
      <main className="pb-24 pt-4 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/transactions" element={<TransactionList />} />
          <Route path="/add" element={<AddTransaction />} />
          <Route path="/transaction/:id" element={<TransactionDetail />} />
          <Route path="/transaction/:id/edit" element={<EditTransaction />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/overdue" element={<OverdueTransactions />} />

        </Routes>
      </main>
      {showBottomNav && <BottomNav />}
    </div>
  );
};

const App = () => {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      setLoading(false);
    };
    getSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!session) {
    return <Auth />;
  } else {
    return (
      <HashRouter>
        <TransactionProvider session={session}>
          <ProfileProvider session={session}>
            <AppContent />
          </ProfileProvider>
        </TransactionProvider>
      </HashRouter>
    );
  }
};

export default App;
