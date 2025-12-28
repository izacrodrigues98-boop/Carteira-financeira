
import React, { useState, useRef } from 'react';
import { X, Plus, Minus, Camera, Image as ImageIcon, Trash2 } from 'lucide-react';
import { Transaction, TransactionType, Category } from '../types';

interface TransactionFormProps {
  categories: Category[];
  onAdd: (transaction: Omit<Transaction, 'id'>) => void;
  onClose: () => void;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ categories, onAdd, onClose }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('despesa');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [imageUrl, setImageUrl] = useState<string | undefined>(undefined);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 1024 * 1024) { // 1MB limit for localStorage safety
        alert("A imagem é muito grande. Por favor, escolha uma imagem com menos de 1MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount || !categoryId) return;

    onAdd({
      description,
      amount: parseFloat(amount),
      type,
      categoryId,
      date,
      imageUrl: type === 'despesa' ? imageUrl : undefined
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-50 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 max-h-[90vh] flex flex-col border border-slate-200">
        <div className="p-6 border-b border-slate-200 flex items-center justify-between flex-shrink-0">
          <h2 className="text-xl font-bold text-slate-800">Nova Transação</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-200/50 rounded-full transition-colors">
            <X size={20} className="text-slate-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setType('despesa')}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all ${
                type === 'despesa' 
                  ? 'border-red-500 bg-red-50/50 text-red-600' 
                  : 'border-slate-200 text-slate-500 hover:border-slate-300 bg-slate-100/30'
              }`}
            >
              <Minus size={18} />
              <span className="font-semibold">Despesa</span>
            </button>
            <button
              type="button"
              onClick={() => setType('receita')}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all ${
                type === 'receita' 
                  ? 'border-emerald-500 bg-emerald-50/50 text-emerald-600' 
                  : 'border-slate-200 text-slate-500 hover:border-slate-300 bg-slate-100/30'
              }`}
            >
              <Plus size={18} />
              <span className="font-semibold">Receita</span>
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1.5">Descrição</label>
              <input
                type="text"
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ex: Supermercado, Salário..."
                className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1.5">Valor (€)</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0,00"
                  className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-mono"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1.5">Data</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1.5">Categoria</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            {type === 'despesa' && (
              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-600">Anexar Recibo</label>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={handleImageChange} 
                />
                
                {imageUrl ? (
                  <div className="relative group rounded-xl overflow-hidden border border-slate-200 aspect-video bg-slate-100">
                    <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <button 
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="p-2 bg-slate-50 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
                      >
                        <Camera size={20} />
                      </button>
                      <button 
                        type="button"
                        onClick={() => setImageUrl(undefined)}
                        className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-6 border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center gap-2 text-slate-400 hover:text-emerald-500 hover:border-emerald-200 hover:bg-emerald-50/20 transition-all"
                  >
                    <ImageIcon size={32} strokeWidth={1.5} />
                    <span className="text-sm font-medium">Clique para escolher imagem</span>
                  </button>
                )}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-slate-800 text-white py-3.5 rounded-xl font-bold hover:bg-slate-900 active:scale-[0.98] transition-all mt-4 flex-shrink-0"
          >
            Adicionar Transação
          </button>
        </form>
      </div>
    </div>
  );
};

export default TransactionForm;
