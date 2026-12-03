import React, { useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from 'recharts';
import { Armchair, BedDouble, Table2, Box } from 'lucide-react';
import { dashboardService } from '../../api/dashboardService';

export function OrderStatisticsCard({ stats }) {
  const icons = [Armchair, BedDouble, Table2, Table2];

  return (
    <div className="bg-[#1a1d3a] rounded-xl p-5 border border-slate-800/60 flex flex-col justify-between">
      <div>
        <h3 className="text-white font-semibold text-sm">Order Statistics</h3>
        <p className="text-xs text-slate-400 mt-0.5">{stats.totalSalesLabel}</p>

        <div className="flex items-center justify-between my-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border-4 border-emerald-400/80 flex flex-col items-center justify-center">
              <span className="text-xs font-bold text-white">{stats.weeklyPercent}%</span>
            </div>
            <div>
              <p className="text-xs text-slate-400">Total Orders</p>
              <p className="text-lg font-bold text-white">{stats.totalOrders}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3.5">
        {stats.categories.map((cat, idx) => {
          const Icon = icons[idx % icons.length];
          return (
            <div key={idx} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#23274d] text-indigo-400">
                  <Icon size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">{cat.name}</p>
                  <p className="text-[11px] text-slate-400 truncate max-w-[140px]">
                    {cat.sub}
                  </p>
                </div>
              </div>
              <span className="text-xs font-semibold text-slate-200">{cat.value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function IncomeChartCard({ initialSeries }) {
  const [activeTab, setActiveTab] = useState('income');
  const [series, setSeries] = useState(initialSeries);

  const handleTabClick = async (tab) => {
    setActiveTab(tab);
    try {
      // Triggers AJAX call to C# endpoint when switching tabs
      const res = await dashboardService.getIncomeStats(tab);
      if (res?.series) setSeries(res.series);
    } catch {
      // Keeps existing series if offline
    }
  };

  return (
    <div className="bg-[#1a1d3a] rounded-xl p-5 border border-slate-800/60 flex flex-col justify-between">
      <div>
        {/* Tabs */}
        <div className="flex items-center gap-2 mb-5">
          {['income', 'expenses', 'profit'].map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabClick(tab)}
              className={`px-3 py-1 rounded-md text-xs font-medium capitalize transition ${
                activeTab === tab
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-lg bg-sky-500/15 text-sky-400">
            <Box size={18} />
          </div>
          <div>
            <p className="text-xs text-slate-400">Total Orders</p>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-white">276k</span>
              <span className="text-xs text-emerald-400">42.9%</span>
            </div>
          </div>
        </div>

        <div className="h-36 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={series}>
              <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 11 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#151830',
                  borderColor: '#334155',
                  borderRadius: '8px',
                }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#6366f1"
                strokeWidth={2.5}
                fill="url(#incomeGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="flex items-center gap-3 pt-3 border-t border-slate-800/70">
        <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-bold">
          $45
        </div>
        <div>
          <p className="text-xs font-medium text-white">Income this week</p>
          <p className="text-[11px] text-slate-400">$39k less than last week</p>
        </div>
      </div>
    </div>
  );
}

export function TrafficSourceCard({ initialTraffic }) {
  const [activeTab, setActiveTab] = useState('browser');
  const [items, setItems] = useState(initialTraffic);

  const handleTabChange = async (tab) => {
    setActiveTab(tab);
    try {
      const res = await dashboardService.getTrafficStats(tab);
      if (res?.items) setItems(res.items);
    } catch {
      // Keeps existing list if offline
    }
  };

  return (
    <div className="bg-[#1a1d3a] rounded-xl p-5 border border-slate-800/60">
      <div className="flex items-center gap-2 mb-5">
        {[
          { id: 'browser', label: 'Browser' },
          { id: 'os', label: 'Operating System' },
          { id: 'country', label: 'Country' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={`px-2.5 py-1 rounded-md text-xs font-medium transition ${
              activeTab === tab.id
                ? 'bg-indigo-600 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.name} className="flex items-center justify-between gap-3">
            <div className="w-24 shrink-0">
              <p className="text-xs font-medium text-white">{item.name}</p>
              <p className="text-[10px] text-slate-400">{item.visits}</p>
            </div>

            <div className="flex-1 bg-[#151830] h-2 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(item.percent, 100)}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>

            <span className="text-xs font-semibold text-slate-300 w-12 text-right">
              {item.percent}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}