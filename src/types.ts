import { subDays, format, startOfDay, eachDayOfInterval } from 'date-fns';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  description: string;
  type: TransactionType;
}

export interface CategoryData {
  name: string;
  value: number;
  color: string;
}

export const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Investments', 'Gift', 'Other'],
  expense: ['Food', 'Rent', 'Utilities', 'Entertainment', 'Transport', 'Shopping', 'Health', 'Other'],
};

export const CATEGORY_COLORS: Record<string, string> = {
  Food: '#F87171',
  Rent: '#60A5FA',
  Utilities: '#FBBF24',
  Entertainment: '#A78BFA',
  Transport: '#34D399',
  Shopping: '#F472B6',
  Health: '#FB923C',
  Other: '#94A3B8',
  Salary: '#10B981',
  Freelance: '#3B82F6',
  Investments: '#8B5CF6',
  Gift: '#F59E0B',
};

// Generate mock data for the last 60 days
const generateMockData = (): Transaction[] => {
  const transactions: Transaction[] = [];
  const now = new Date();

  for (let i = 0; i < 150; i++) {
    const type: TransactionType = Math.random() > 0.7 ? 'income' : 'expense';
    const categories = CATEGORIES[type];
    const category = categories[Math.floor(Math.random() * categories.length)];
    const date = subDays(now, Math.floor(Math.random() * 60));
    
    transactions.push({
      id: Math.random().toString(36).substring(2, 9),
      date: date.toISOString(),
      amount: type === 'income' 
        ? Math.floor(Math.random() * 5000) + 500 
        : Math.floor(Math.random() * 200) + 10,
      category,
      description: `${category} transaction`,
      type,
    });
  }

  return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const MOCK_TRANSACTIONS = generateMockData();

export const getChartData = (transactions: Transaction[]) => {
  const now = new Date();
  const sixtyDaysAgo = subDays(now, 60);
  
  const days = eachDayOfInterval({
    start: sixtyDaysAgo,
    end: now,
  });

  let runningBalance = 15000; // Starting balance 60 days ago

  return days.map(day => {
    const dayStr = startOfDay(day).toISOString();
    const dayTransactions = transactions.filter(t => startOfDay(new Date(t.date)).toISOString() === dayStr);
    
    const income = dayTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const expense = dayTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    runningBalance += (income - expense);

    return {
      date: format(day, 'MMM dd'),
      income,
      expense,
      balance: runningBalance,
    };
  });
};

export const getCategoryData = (transactions: Transaction[], type: TransactionType): CategoryData[] => {
  const totals: Record<string, number> = {};
  
  transactions
    .filter(t => t.type === type)
    .forEach(t => {
      totals[t.category] = (totals[t.category] || 0) + t.amount;
    });

  return Object.entries(totals).map(([name, value]) => ({
    name,
    value,
    color: CATEGORY_COLORS[name] || '#CBD5E1',
  }));
};
