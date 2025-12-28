
import React, { useState } from 'react';
import { Search, Trash2, Calendar, ReceiptText, Image as ImageIcon, X } from 'lucide-react';
import { Transaction, Category } from '../types';
import { getIcon } from '../constants';

interface TransactionListProps {
  transactions: Transaction[];
  categories: Category[];
  onDelete: (id: string) => void;
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, categories, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'todos' | 'receita' | 'despesa'>('todos');
  const [filterCategory, setFilterCategory] = useState<string>('todas');
  const [viewingImage, setViewingImage] = useState<string | null>(null);

  const filteredTransactions = transactions
    .filter(t => 
      t.description.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filterType === 'todos' || t.type === filterType) &&
      (filterCategory === 'todas' || t.categoryId === filterCategory)
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const getCategory = (id: string) => {
    return categories.find(c => c.id === id) || categories.find(c => c.name === 'Outros') || categories[0];
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Histórico de Transações</h2>
        
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Pesquisar descrição..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="flex-1 min-w-[160px] px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm font-medium text-slate-600"
            >
              <option value="todas">Todas as Categorias</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
            
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm font-medium text-slate-600"
            >
              <option value="todos">Todos os Tipos</option>
              <option value="receita">Receitas</option>
              <option value="despesa">Despesas</option>
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((t) => {
            const cat = getCategory(t.categoryId);
            return (
              <div 
                key={t.id} 
                className="bg-slate-50 p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between hover:border-emerald-200 transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 duration-200 ${cat.color}`}>
                    {getIcon(cat.iconName, 22)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-slate-800">{t.description}</h4>
                      {t.imageUrl && (
                        <button 
                          onClick={() => setViewingImage(t.imageUrl || null)}
                          className="text-emerald-500 hover:text-emerald-600 transition-colors"
                          title="Ver recibo"
                        >
                          <ImageIcon size={14} />
                        </button>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400 uppercase tracking-tight">
                      <span>{cat.name}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Calendar size={10} />
                        {new Date(t.date).toLocaleDateString('pt-PT')}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p className={`text-lg font-bold tabular-nums ${t.type === 'receita' ? 'text-emerald-600' : 'text-slate-800'}`}>
                    {t.type === 'receita' ? '+' : '-'} {t.amount.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}
                  </p>
                  <button 
                    onClick={() => onDelete(t.id)}
                    className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="bg-slate-50 border border-dashed border-slate-300 rounded-3xl py-16 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ReceiptText className="text-slate-300" size={32} />
            </div>
            <p className="text-slate-400 font-medium">Nenhuma transação encontrada com estes filtros.</p>
          </div>
        )}
      </div>

      {/* Image Viewer Modal */}
      {viewingImage && (
        <div 
          className="fixed inset-0 bg-slate-900/90 backdrop-blur-md flex items-center justify-center p-4 z-[100] animate-in fade-in duration-300"
          onClick={() => setViewingImage(null)}
        >
          <div className="relative max-w-4xl w-full flex flex-col items-center gap-4" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setViewingImage(null)}
              className="absolute -top-12 right-0 p-2 text-white hover:text-slate-300 transition-colors"
            >
              <X size={32} />
            </button>
            <img 
              src={viewingImage} 
              alt="Recibo" 
              className="max-w-full max-h-[80vh] rounded-2xl shadow-2xl object-contain border-4 border-white/5" 
            />
            <p className="text-white/60 text-sm font-medium">Recibo em Anexo</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionList;
