import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Transactions } from './components/Transactions';
import { Settings } from './components/Settings';
import { TransactionForm } from './components/TransactionForm';
import { MOCK_TRANSACTIONS, Transaction } from './types';

function AppContent() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const handleSaveTransaction = (data: Omit<Transaction, 'id'> & { id?: string }) => {
    if (data.id) {
      // Edit
      setTransactions(prev => prev.map(t => t.id === data.id ? { ...data, id: data.id! } as Transaction : t));
    } else {
      // Add
      const newTransaction: Transaction = {
        ...data,
        id: Math.random().toString(36).substring(2, 9),
      };
      setTransactions(prev => [newTransaction, ...prev]);
    }
    setIsFormOpen(false);
    setEditingTransaction(null);
  };

  const handleDeleteTransaction = (id: string) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      setTransactions(prev => prev.filter(t => t.id !== id));
    }
  };

  const handleEditTransaction = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsFormOpen(true);
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'dashboard' && (
        <Dashboard 
          transactions={transactions} 
          onAddTransaction={() => setIsFormOpen(true)} 
        />
      )}
      {activeTab === 'transactions' && (
        <Transactions 
          transactions={transactions} 
          onEdit={handleEditTransaction}
          onDelete={handleDeleteTransaction}
        />
      )}
      {activeTab === 'settings' && <Settings />}

      {isFormOpen && (
        <TransactionForm 
          transaction={editingTransaction}
          onSave={handleSaveTransaction}
          onClose={() => {
            setIsFormOpen(false);
            setEditingTransaction(null);
          }}
        />
      )}
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
