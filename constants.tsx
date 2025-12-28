
import React from 'react';
import * as Icons from 'lucide-react';
import { Category } from './types';

// List of icons available for the user to choose for their custom categories
export const AVAILABLE_ICONS = [
  'Utensils', 'Car', 'Home', 'Gamepad2', 'Stethoscope', 
  'GraduationCap', 'ShoppingBag', 'MoreHorizontal',
  'Zap', 'Coffee', 'Music', 'Plane', 'Dumbbell', 
  'Gift', 'Wrench', 'Bus', 'Wifi', 'Smartphone'
];

export const PRESET_COLORS = [
  'bg-emerald-100 text-emerald-600',
  'bg-blue-100 text-blue-600',
  'bg-orange-100 text-orange-600',
  'bg-purple-100 text-purple-600',
  'bg-pink-100 text-pink-600',
  'bg-red-100 text-red-600',
  'bg-indigo-100 text-indigo-600',
  'bg-yellow-100 text-yellow-600',
  'bg-slate-100 text-slate-600',
  'bg-cyan-100 text-cyan-600'
];

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'cat_1', name: 'Alimentação', iconName: 'Utensils', color: 'bg-orange-100 text-orange-600' },
  { id: 'cat_2', name: 'Transporte', iconName: 'Car', color: 'bg-blue-100 text-blue-600' },
  { id: 'cat_3', name: 'Habitação', iconName: 'Home', color: 'bg-purple-100 text-purple-600' },
  { id: 'cat_4', name: 'Lazer', iconName: 'Gamepad2', color: 'bg-pink-100 text-pink-600' },
  { id: 'cat_5', name: 'Saúde', iconName: 'Stethoscope', color: 'bg-red-100 text-red-600' },
  { id: 'cat_6', name: 'Educação', iconName: 'GraduationCap', color: 'bg-indigo-100 text-indigo-600' },
  { id: 'cat_7', name: 'Compras', iconName: 'ShoppingBag', color: 'bg-yellow-100 text-yellow-600' },
  { id: 'cat_8', name: 'Outros', iconName: 'MoreHorizontal', color: 'bg-gray-100 text-gray-600' },
];

export const getIcon = (name: string, size = 18) => {
  const IconComponent = (Icons as any)[name] || Icons.HelpCircle;
  return <IconComponent size={size} />;
};
