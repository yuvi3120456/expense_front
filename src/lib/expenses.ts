export interface Expense {
  id: string;
  userId: string;
  amount: number;
  description: string;
  category: string;
  date: string;
  createdAt: string;
}

export const categories = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Bills & Utilities',
  'Healthcare',
  'Travel',
  'Education',
  'Personal Care',
  'Others'
];

export const expenseService = {
  getUserExpenses: (userId: string): Expense[] => {
    const expenses = JSON.parse(localStorage.getItem('expense-tracker-expenses') || '[]');
    return expenses.filter((expense: Expense) => expense.userId === userId);
  },

  addExpense: (expense: Omit<Expense, 'id' | 'createdAt'>): Expense => {
    const expenses = JSON.parse(localStorage.getItem('expense-tracker-expenses') || '[]');
    const newExpense: Expense = {
      ...expense,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    
    expenses.push(newExpense);
    localStorage.setItem('expense-tracker-expenses', JSON.stringify(expenses));
    return newExpense;
  },

  updateExpense: (id: string, updates: Partial<Expense>): Expense | null => {
    const expenses = JSON.parse(localStorage.getItem('expense-tracker-expenses') || '[]');
    const index = expenses.findIndex((expense: Expense) => expense.id === id);
    
    if (index !== -1) {
      expenses[index] = { ...expenses[index], ...updates };
      localStorage.setItem('expense-tracker-expenses', JSON.stringify(expenses));
      return expenses[index];
    }
    return null;
  },

  deleteExpense: (id: string): boolean => {
    const expenses = JSON.parse(localStorage.getItem('expense-tracker-expenses') || '[]');
    const filteredExpenses = expenses.filter((expense: Expense) => expense.id !== id);
    localStorage.setItem('expense-tracker-expenses', JSON.stringify(filteredExpenses));
    return true;
  },

  getTotalByCategory: (userId: string): Record<string, number> => {
    const expenses = expenseService.getUserExpenses(userId);
    return expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {} as Record<string, number>);
  }
};