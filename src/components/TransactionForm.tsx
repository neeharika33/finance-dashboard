import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Transaction, CATEGORIES, TransactionType } from '../types';
import { cn } from '../lib/utils';

interface TransactionFormProps {
  transaction?: Transaction | null;
  onSave: (transaction: Omit<Transaction, 'id'> & { id?: string }) => void;
  onClose: () => void;
}

export const TransactionForm: React.FC<TransactionFormProps> = ({ transaction, onSave, onClose }) => {
  const [formData, setFormData] = useState<Omit<Transaction, 'id'>>({
    date: new Date().toISOString().split('T')[0],
    amount: 0,
    category: CATEGORIES.expense[0],
    description: '',
    type: 'expense',
  });

  useEffect(() => {
    if (transaction) {
      setFormData({
        date: transaction.date.split('T')[0],
        amount: transaction.amount,
        category: transaction.category,
        description: transaction.description,
        type: transaction.type,
      });
    }
  }, [transaction]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData, id: transaction?.id });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="text-xl font-bold">{transaction ? 'Edit Transaction' : 'New Transaction'}</h3>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
            {(['expense', 'income'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => {
                  setFormData(prev => ({ 
                    ...prev, 
                    type, 
                    category: CATEGORIES[type][0] 
                  }));
                }}
                className={cn(
                  "flex-1 rounded-lg py-2 text-sm font-semibold capitalize transition-all",
                  formData.type === type 
                    ? "bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white" 
                    : "text-slate-500"
                )}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Amount</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
              <input
                type="number"
                required
                value={formData.amount}
                onChange={(e) => setFormData(prev => ({ ...prev, amount: parseFloat(e.target.value) }))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-8 pr-4 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-800"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 px-4 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-800"
            >
              {CATEGORIES[formData.type].map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Date</label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 px-4 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-800"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 px-4 outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-800"
              rows={3}
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-indigo-600 py-3 font-bold text-white shadow-lg shadow-indigo-500/20 transition-all hover:bg-indigo-700 active:scale-95"
          >
            {transaction ? 'Update Transaction' : 'Add Transaction'}
          </button>
        </form>
      </div>
    </div>
  );
};
