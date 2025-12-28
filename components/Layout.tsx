
import React from 'react';
import { LayoutDashboard, ReceiptText, PieChart, Tags } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Início', icon: <LayoutDashboard size={20} /> },
    { id: 'transactions', label: 'Gastos', icon: <ReceiptText size={20} /> },
    { id: 'stats', label: 'Estatísticas', icon: <PieChart size={20} /> },
    { id: 'categories', label: 'Categorias', icon: <Tags size={20} /> },
  ];

  return (
    <div className="min-h-screen pb-20 md:pb-0 md:pl-64 flex flex-col bg-slate-100">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full w-64 bg-slate-50 border-r border-slate-200 flex-col p-6 z-30">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">€</div>
          <h1 className="text-xl font-bold text-slate-800">Finanças Pro</h1>
        </div>
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                activeTab === item.id 
                  ? 'bg-emerald-100/50 text-emerald-700 font-semibold' 
                  : 'text-slate-500 hover:bg-slate-200/50 hover:text-slate-700'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Header for Mobile */}
      <header className="md:hidden sticky top-0 bg-slate-50 border-b border-slate-200 px-6 py-4 flex items-center justify-between z-30">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">€</div>
          <h1 className="text-lg font-bold text-slate-800">Finanças Pro</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto p-4 md:p-8">
        {children}
      </main>

      {/* Bottom Nav for Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-slate-50 border-t border-slate-200 flex justify-around p-3 z-30">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${
              activeTab === item.id ? 'text-emerald-600' : 'text-slate-400'
            }`}
          >
            {item.icon}
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Layout;
