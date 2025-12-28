
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import TransactionList from './components/TransactionList';
import Stats from './components/Stats';
import TransactionForm from './components/TransactionForm';
import CategoryManager from './components/CategoryManager';
import { Transaction, Category } from './types';
import { Plus } from 'lucide-react';
import { DEFAULT_CATEGORIES } from './constants';

const STORAGE_KEY = 'financas_pro_pt_data';
const CAT_STORAGE_KEY = 'financas_pro_pt_categories';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  // Load data from LocalStorage
  useEffect(() => {
    // Categories
    const savedCats = localStorage.getItem(CAT_STORAGE_KEY);
    let loadedCats = DEFAULT_CATEGORIES;
    if (savedCats) {
      try {
        loadedCats = JSON.parse(savedCats);
      } catch (e) {
        console.error("Erro ao carregar categorias");
      }
    }
    setCategories(loadedCats);

    // Transactions
    const savedTxs = localStorage.getItem(STORAGE_KEY);
    if (savedTxs) {
      try {
        setTransactions(JSON.parse(savedTxs));
      } catch (e) {
        console.error("Erro ao carregar transações");
      }
    } else {
      // Use category IDs for initial mock data
      setTransactions([
        { id: '1', description: 'Salário Base', amount: 1500, type: 'receita', categoryId: 'cat_8', date: '2024-09-01' },
        { id: '2', description: 'Supermercado Continente', amount: 85.50, type: 'despesa', categoryId: 'cat_1', date: '2024-09-05' },
        { id: '3', description: 'Renda do Apartamento', amount: 650, type: 'despesa', categoryId: 'cat_3', date: '2024-09-02' },
        { id: '4', description: 'Passe Navegante', amount: 30, type: 'despesa', categoryId: 'cat_2', date: '2024-09-01' },
        { id: '5', description: 'Jantar com amigos', amount: 42.20, type: 'despesa', categoryId: 'cat_4', date: '2024-09-08' },
      ]);
    }
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    if (categories.length > 0) {
      localStorage.setItem(CAT_STORAGE_KEY, JSON.stringify(categories));
    }
  }, [categories]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (newTx: Omit<Transaction, 'id'>) => {
    const transaction: Transaction = {
      ...newTx,
      id: Math.random().toString(36).substring(2, 9)
    };
    setTransactions([transaction, ...transactions]);
  };

  const deleteTransaction = (id: string) => {
    if (confirm('Tens a certeza que desejas eliminar esta transação?')) {
      setTransactions(transactions.filter(t => t.id !== id));
    }
  };

  const addCategory = (cat: Omit<Category, 'id'>) => {
    const newCat: Category = {
      ...cat,
      id: 'cat_' + Math.random().toString(36).substring(2, 9)
    };
    setCategories([...categories, newCat]);
  };

  const updateCategory = (id: string, name: string) => {
    if (!name.trim()) return;
    setCategories(categories.map(c => c.id === id ? { ...c, name: name.trim() } : c));
  };

  const updateCategoryIcon = (id: string, iconName: string) => {
    setCategories(categories.map(c => c.id === id ? { ...c, iconName } : c));
  };

  const deleteCategory = (id: string) => {
    const catToDelete = categories.find(c => c.id === id);
    if (catToDelete?.name === 'Outros') return;

    if (confirm(`Ao eliminar "${catToDelete?.name}", todos os gastos associados serão movidos para "Outros". Continuar?`)) {
      const othersCat = categories.find(c => c.name === 'Outros') || categories[0];
      setTransactions(transactions.map(t => t.categoryId === id ? { ...t, categoryId: othersCat.id } : t));
      setCategories(categories.filter(c => c.id !== id));
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard transactions={transactions} categories={categories} />;
      case 'transactions':
        return <TransactionList transactions={transactions} categories={categories} onDelete={deleteTransaction} />;
      case 'stats':
        return <Stats transactions={transactions} categories={categories} />;
      case 'categories':
        return (
          <CategoryManager 
            categories={categories} 
            onAdd={addCategory} 
            onUpdate={updateCategory}
            onUpdateIcon={updateCategoryIcon}
            onDelete={deleteCategory} 
          />
        );
      default:
        return <Dashboard transactions={transactions} categories={categories} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      <div className="max-w-4xl mx-auto">
        {renderContent()}
      </div>

      <button
        onClick={() => setIsFormOpen(true)}
        className="fixed bottom-24 right-6 md:bottom-12 md:right-12 w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center shadow-xl shadow-slate-200 hover:bg-slate-800 hover:scale-110 active:scale-95 transition-all z-40"
        title="Nova Transação"
      >
        <Plus size={28} />
      </button>

      {isFormOpen && (
        <TransactionForm 
          categories={categories}
          onAdd={addTransaction} 
          onClose={() => setIsFormOpen(false)} 
        />
      )}
    </Layout>
  );
};

export default App;
