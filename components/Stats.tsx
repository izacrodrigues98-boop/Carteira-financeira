
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Transaction, Category } from '../types';
import { getIcon } from '../constants';

interface StatsProps {
  transactions: Transaction[];
  categories: Category[];
}

const Stats: React.FC<StatsProps> = ({ transactions, categories }) => {
  const categoryData = transactions
    .filter(t => t.type === 'despesa')
    .reduce((acc: any[], t) => {
      const cat = categories.find(c => c.id === t.categoryId) || categories.find(c => c.name === 'Outros') || categories[0];
      const existing = acc.find(item => item.id === cat.id);
      if (existing) {
        existing.value += t.amount;
      } else {
        acc.push({ id: cat.id, name: cat.name, value: t.amount, color: cat.color });
      }
      return acc;
    }, []);

  const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#f43f5e', '#6366f1', '#eab308', '#64748b'];

  const monthlyData = [
    { name: 'Jan', receitas: 1200, despesas: 900 },
    { name: 'Fev', receitas: 1500, despesas: 1100 },
    { name: 'Mar', receitas: 1400, despesas: 1300 },
    { name: 'Abr', receitas: 1700, despesas: 1000 },
    { name: 'Mai', receitas: 1800, despesas: 1200 },
    { name: 'Jun', receitas: 2000, despesas: 1400 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-bold text-slate-800">Análise Financeira</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">Gastos por Categoria</h3>
          <div className="h-[300px]">
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}
                    formatter={(value: number) => value.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}
                  />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400 text-sm italic">
                Sem despesas registadas.
              </div>
            )}
          </div>
        </div>

        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">Tendência Mensal</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} hide />
                <Tooltip contentStyle={{ backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                <Legend />
                <Bar dataKey="receitas" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
                <Bar dataKey="despesas" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-6">Resumo por Categoria</h3>
        <div className="space-y-4">
          {categoryData.sort((a,b) => b.value - a.value).map((catData) => {
            const cat = categories.find(c => c.id === catData.id) || categories[0];
            return (
              <div key={cat.id} className="flex items-center gap-4 p-2 hover:bg-slate-100/50 rounded-xl transition-colors">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${cat.color}`}>
                  {getIcon(cat.iconName, 18)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-semibold text-slate-700">{cat.name}</span>
                    <span className="text-sm font-bold text-slate-900">{catData.value.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' })}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 rounded-full" 
                      style={{ width: `${Math.min(100, (catData.value / transactions.filter(t => t.type === 'despesa').reduce((s,t) => s + t.amount, 0)) * 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Stats;
