
import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Wallet, Sparkles, Loader2, Image as ImageIcon } from 'lucide-react';
import { Transaction, Category } from '../types';
import { getFinancialAdvice } from '../services/geminiService';
import { getIcon } from '../constants';

interface DashboardProps {
  transactions: Transaction[];
  categories: Category[];
}

const Dashboard: React.FC<DashboardProps> = ({ transactions, categories }) => {
  const [advice, setAdvice] = useState<string>('');
  const [isLoadingAdvice, setIsLoadingAdvice] = useState(false);

  const totalIncome = transactions
    .filter(t => t.type === 'receita')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'despesa')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  const fetchAdvice = async () => {
    if (transactions.length === 0) return;
    setIsLoadingAdvice(true);
    const result = await getFinancialAdvice(transactions.map(t => ({
      ...t,
      categoryId: categories.find(c => c.id === t.categoryId)?.name || 'Outros'
    })) as any);
    setAdvice(result);
    setIsLoadingAdvice(false);
  };

  useEffect(() => {
    if (transactions.length > 0 && !advice) {
      fetchAdvice();
    }
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl p-6 text-white shadow-lg shadow-emerald-200">
          <div className="flex items-center gap-2 opacity-80 mb-2">
            <Wallet size={16} />
            <span className="text-sm font-medium uppercase tracking-wider">Saldo Total</span>
          </div>
          <h2 className="text-4xl font-bold mb-6">
            {balance.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}
          </h2>
          <div className="flex justify-between items-end">
            <div>
              <p className="text-emerald-100 text-xs mb-1">Este Mês</p>
              <p className="font-semibold">Setembro 2024</p>
            </div>
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
              <TrendingUp size={20} />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full md:w-64">
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 bg-emerald-100/50 text-emerald-600 rounded-xl flex items-center justify-center">
              <TrendingUp size={20} />
            </div>
            <div>
              <p className="text-slate-500 text-xs font-medium uppercase">Receitas</p>
              <p className="text-lg font-bold text-slate-800">
                +{totalIncome.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}
              </p>
            </div>
          </div>
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 bg-red-100/50 text-red-600 rounded-xl flex items-center justify-center">
              <TrendingDown size={20} />
            </div>
            <div>
              <p className="text-slate-500 text-xs font-medium uppercase">Despesas</p>
              <p className="text-lg font-bold text-slate-800">
                -{totalExpenses.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center">
              <Sparkles size={18} />
            </div>
            <h3 className="font-bold text-slate-800">Dicas da Inteligência Artificial</h3>
          </div>
          <button 
            onClick={fetchAdvice}
            disabled={isLoadingAdvice || transactions.length === 0}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 disabled:opacity-50 transition-colors uppercase tracking-wider"
          >
            {isLoadingAdvice ? 'A analisar...' : 'Atualizar Dicas'}
          </button>
        </div>
        
        {isLoadingAdvice ? (
          <div className="flex flex-col items-center justify-center py-8 gap-3 text-slate-400">
            <Loader2 size={32} className="animate-spin text-indigo-500" />
            <p className="text-sm font-medium">A analisar os teus hábitos financeiros...</p>
          </div>
        ) : advice ? (
          <div className="bg-slate-100/50 rounded-2xl p-5 text-slate-700 text-sm leading-relaxed border border-slate-200">
             <div className="whitespace-pre-line">{advice}</div>
          </div>
        ) : (
          <div className="text-center py-10 px-6 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-100/30">
            <p className="text-slate-400 text-sm mb-4">
              Adiciona algumas transações para receberes conselhos personalizados.
            </p>
          </div>
        )}
      </div>

      <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200 shadow-sm overflow-hidden">
        <h3 className="font-bold text-slate-800 mb-6">Últimos Movimentos</h3>
        <div className="space-y-4">
          {transactions.slice(0, 5).length > 0 ? (
            transactions.slice(0, 5).map((t) => {
              const cat = categories.find(c => c.id === t.categoryId) || categories[0];
              return (
                <div key={t.id} className="flex items-center justify-between group p-2 hover:bg-slate-100/50 rounded-xl transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${cat.color}`}>
                      {getIcon(cat.iconName, 18)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-slate-800">{t.description}</p>
                        {t.imageUrl && <ImageIcon size={12} className="text-emerald-500" />}
                      </div>
                      <p className="text-[11px] text-slate-400 font-medium uppercase">{cat.name}</p>
                    </div>
                  </div>
                  <p className={`text-sm font-bold ${t.type === 'receita' ? 'text-emerald-600' : 'text-slate-700'}`}>
                    {t.type === 'receita' ? '+' : '-'} {t.amount.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}
                  </p>
                </div>
              );
            })
          ) : (
            <p className="text-center text-slate-400 py-4 text-sm">Sem movimentos recentes.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
