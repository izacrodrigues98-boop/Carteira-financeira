
export type TransactionType = 'receita' | 'despesa';

export interface Category {
  id: string;
  name: string;
  iconName: string;
  color: string;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  categoryId: string;
  date: string;
  imageUrl?: string; // Base64 string for the receipt image
}

export interface FinancialStats {
  balance: number;
  totalIncome: number;
  totalExpenses: number;
}
