import React from 'react';
import { 
  Target, Image, Magnet, LayoutTemplate, MousePointerClick, 
  Mail, PlayCircle, Flame, DollarSign, Repeat, BarChart3 
} from 'lucide-react';

export const SectionHeader = ({ title, icon: Icon, description }: any) => (
  <div className="mb-8 border-b border-zinc-800 pb-6">
    <div className="flex items-center gap-3 mb-2">
      <div className="p-2.5 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
        <Icon className="w-6 h-6 text-emerald-400" />
      </div>
      <h1 className="text-3xl font-display font-bold text-white tracking-tight">{title}</h1>
    </div>
    {description && <p className="text-zinc-400 text-lg">{description}</p>}
  </div>
);

export const Card = ({ children, title, subtitle, className = '' }: any) => (
  <div className={`bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-sm ${className}`}>
    {(title || subtitle) && (
      <div className="mb-4">
        {title && <h3 className="text-xl font-bold text-zinc-100">{title}</h3>}
        {subtitle && <p className="text-sm text-zinc-400 mt-1">{subtitle}</p>}
      </div>
    )}
    {children}
  </div>
);

export const Badge = ({ children, variant = 'default' }: any) => {
  const styles = {
    default: 'bg-zinc-800 text-zinc-300 border-zinc-700',
    brand: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    alert: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  }[variant as 'default' | 'brand' | 'alert'] || 'bg-zinc-800 text-zinc-300 border-zinc-700';

  return (
    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${styles}`}>
      {children}
    </span>
  );
};
