import React from 'react';
import { Users, Box, BarChart2, DollarSign, ArrowUpRight } from 'lucide-react';

export function KpiGrid({ kpis }) {
  const cards = [
    {
      title: 'Total Visitor',
      value: kpis.visitors.value,
      change: kpis.visitors.change,
      positive: kpis.visitors.isPositive,
      icon: Users,
      iconBg: 'bg-indigo-500/15 text-indigo-400',
    },
    {
      title: 'Orders',
      value: kpis.orders.value,
      change: kpis.orders.change,
      positive: kpis.orders.isPositive,
      icon: Box,
      iconBg: 'bg-sky-500/15 text-sky-400',
    },
    {
      title: 'Sales',
      value: kpis.sales.value,
      change: kpis.sales.change,
      positive: kpis.sales.isPositive,
      icon: BarChart2,
      iconBg: 'bg-emerald-500/15 text-emerald-400',
    },
    {
      title: 'Revenue',
      value: kpis.revenue.value,
      change: kpis.revenue.change,
      positive: kpis.revenue.isPositive,
      icon: DollarSign,
      iconBg: 'bg-amber-500/15 text-amber-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {cards.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.title}
            className="bg-[#1a1d3a] p-4 rounded-xl border border-slate-800/60 flex items-center justify-between"
          >
            <div>
              <p className="text-xs text-slate-400 mb-1">{item.title}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-white">{item.value}</span>
                <span
                  className={`text-xs font-medium ${
                    item.positive ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {item.change}
                </span>
              </div>
            </div>
            <div className={`p-3 rounded-xl ${item.iconBg}`}>
              <Icon size={20} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function PromoBanner({ onAction }) {
  return (
    <div className="bg-gradient-to-r from-[#4f46e5] to-[#6366f1] rounded-xl p-6 relative overflow-hidden flex items-center justify-between">
      <div className="z-10 max-w-[62%]">
        <h2 className="text-white font-bold text-lg leading-snug">
          Top Selling Product of the Week 🎉
        </h2>
        <p className="text-indigo-100/80 text-xs mt-1.5 mb-4 leading-relaxed">
          You have done 72% more sales today. Check your new badge in your profile.
        </p>
        <button
          onClick={onAction}
          className="inline-flex items-center gap-2 bg-[#facc15] hover:bg-yellow-300 text-slate-950 font-bold text-xs px-4 py-2 rounded-full transition"
        >
          SEE NOW
          <span className="bg-slate-950 text-white rounded-full p-0.5">
            <ArrowUpRight size={12} />
          </span>
        </button>
      </div>

      {/* Decorative Right Accent + Product Preview */}
      <div className="w-28 h-28 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20 shrink-0">
        <span className="text-4xl">🪑</span>
      </div>
    </div>
  );
}