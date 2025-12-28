
import React, { useState } from 'react';
import { Plus, Trash2, X, Check, Edit2 } from 'lucide-react';
import { Category } from '../types';
import { AVAILABLE_ICONS, PRESET_COLORS, getIcon } from '../constants';

interface CategoryManagerProps {
  categories: Category[];
  onAdd: (cat: Omit<Category, 'id'>) => void;
  onUpdate: (id: string, name: string) => void;
  onUpdateIcon: (id: string, iconName: string) => void;
  onDelete: (id: string) => void;
}

const CategoryManager: React.FC<CategoryManagerProps> = ({ categories, onAdd, onUpdate, onUpdateIcon, onDelete }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState('');
  const [iconName, setIconName] = useState(AVAILABLE_ICONS[0]);
  const [color, setColor] = useState(PRESET_COLORS[0]);

  // States for inline editing
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState('');

  // State for icon selector modal
  const [editingIconId, setEditingIconId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    onAdd({ name, iconName, color });
    setName('');
    setIsAdding(false);
  };

  const startEditing = (cat: Category) => {
    setEditingId(cat.id);
    setEditingValue(cat.name);
  };

  const submitEdit = (id: string) => {
    if (editingValue.trim() && editingId === id) {
      onUpdate(id, editingValue);
    }
    setEditingId(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.key === 'Enter') {
      submitEdit(id);
    } else if (e.key === 'Escape') {
      setEditingId(null);
    }
  };

  const handleIconSelect = (icon: string) => {
    if (editingIconId) {
      onUpdateIcon(editingIconId, icon);
      setEditingIconId(null);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">Gerir Categorias</h2>
        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-emerald-700 transition-all"
        >
          <Plus size={18} />
          Nova Categoria
        </button>
      </div>

      {isAdding && (
        <div className="bg-slate-50 p-6 rounded-3xl border border-emerald-200 shadow-lg shadow-emerald-50 animate-in zoom-in-95 duration-200">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800">Criar Categoria</h3>
            <button onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
              <X size={20} />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-2">Nome</label>
              <input
                type="text"
                autoFocus
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Assinaturas, Ginásio..."
                className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 mb-3">Escolher Cor</label>
              <div className="flex flex-wrap gap-3">
                {PRESET_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${c} ${color === c ? 'ring-2 ring-slate-900 ring-offset-2' : 'hover:scale-110'}`}
                  >
                    {color === c && <Check size={16} />}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 mb-3">Escolher Ícone</label>
              <div className="grid grid-cols-6 sm:grid-cols-9 gap-3">
                {AVAILABLE_ICONS.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    onClick={() => setIconName(icon)}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${iconName === icon ? 'bg-slate-800 text-white border-slate-800' : 'bg-slate-100 text-slate-400 border-slate-200 hover:border-emerald-500 hover:text-emerald-500'}`}
                  >
                    {getIcon(icon, 20)}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 text-white py-3.5 rounded-xl font-bold hover:bg-emerald-700 transition-all"
            >
              Salvar Categoria
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <div key={cat.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between group h-[80px] hover:border-slate-300 transition-colors">
            <div className="flex items-center gap-4 flex-1">
              <div 
                className={`relative w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 cursor-pointer transition-transform hover:scale-105 active:scale-95 ${cat.color}`}
                onClick={() => setEditingIconId(cat.id)}
                title="Mudar ícone"
              >
                {getIcon(cat.iconName, 22)}
                <div className="absolute -top-1 -right-1 bg-slate-50 text-slate-400 rounded-full p-1 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity border border-slate-200">
                  <Edit2 size={8} />
                </div>
              </div>
              
              <div className="flex-1">
                {editingId === cat.id ? (
                  <input
                    autoFocus
                    value={editingValue}
                    onChange={(e) => setEditingValue(e.target.value)}
                    onBlur={() => submitEdit(cat.id)}
                    onKeyDown={(e) => handleKeyDown(e, cat.id)}
                    className="w-full bg-slate-100 border border-emerald-500 rounded-lg px-2 py-1 text-slate-800 font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                ) : (
                  <span 
                    onClick={() => startEditing(cat)}
                    className="font-bold text-slate-800 cursor-text hover:text-emerald-600 transition-colors block py-1"
                    title="Clique para editar nome"
                  >
                    {cat.name}
                  </span>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {cat.name !== 'Outros' && !editingId && (
                <button
                  onClick={() => onDelete(cat.id)}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all md:opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={18} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Icon Selection Modal */}
      {editingIconId && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-[60] animate-in fade-in duration-200">
          <div className="bg-slate-50 rounded-3xl p-6 w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200 border border-slate-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-slate-800">Escolher Ícone</h3>
              <button onClick={() => setEditingIconId(null)} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                <X size={20} className="text-slate-500" />
              </button>
            </div>
            
            <div className="grid grid-cols-5 gap-3 max-h-[400px] overflow-y-auto p-1">
              {AVAILABLE_ICONS.map((icon) => {
                const currentCat = categories.find(c => c.id === editingIconId);
                const isSelected = currentCat?.iconName === icon;
                return (
                  <button
                    key={icon}
                    onClick={() => handleIconSelect(icon)}
                    className={`w-full aspect-square rounded-2xl flex items-center justify-center border-2 transition-all ${
                      isSelected 
                      ? 'bg-emerald-600 text-white border-emerald-600 scale-105 shadow-lg shadow-emerald-200' 
                      : 'bg-slate-100 text-slate-400 border-slate-200 hover:border-emerald-500 hover:text-emerald-500'
                    }`}
                  >
                    {getIcon(icon, 24)}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setEditingIconId(null)}
                className="px-6 py-2.5 bg-slate-200 text-slate-600 rounded-xl font-bold hover:bg-slate-300 transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryManager;
