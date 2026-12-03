import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import { DollarSign, Wallet } from 'lucide-react';

export default function TotalRevenueCard({
  chartData,
  year,
  onYearChange,
  growthPercentage,
  companyGrowth,
  yearlyComparison,
}) {
  return (
    <div className="bg-[#1a1d3a] rounded-xl p-6 border border-slate-800/60 grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Dual Capsule Bar Chart */}
      <div className="lg:col-span-8 lg:border-r lg:border-slate-800/80 lg:pr-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-white font-semibold text-base">Total Revenue</h3>
            <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> 2024
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> 2023
              </span>
            </div>
          </div>
        </div>

        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} stackOffset="sign" barSize={10}>
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
              />
              <Tooltip
                cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                contentStyle={{
                  backgroundColor: '#151830',
                  borderColor: '#334155',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <ReferenceLine y={0} stroke="#334155" strokeDasharray="3 3" />
              <Bar dataKey="y2024" stackId="a" fill="#6366f1" radius={[6, 6, 6, 6]} />
              <Bar dataKey="y2023" stackId="a" fill="#facc15" radius={[6, 6, 6, 6]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Right: Growth Radial Gauge */}
      <div className="lg:col-span-4 flex flex-col items-center justify-between">
        <div className="w-full flex justify-end">
          <select
            value={year}
            onChange={(e) => onYearChange(Number(e.target.value))}
            className="bg-[#23274d] text-indigo-300 text-xs font-medium px-3 py-1.5 rounded-lg border border-indigo-500/30 focus:outline-none"
          >
            <option value={2024}>2024</option>
            <option value={2025}>2025</option>
            <option value={2026}>2026</option>
          </select>
        </div>

        {/* SVG Radial Progress */}
        <div className="relative w-32 h-32 flex items-center justify-center my-2">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="#262b52"
              strokeWidth="8"
              fill="none"
            />
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="#6366f1"
              strokeWidth="8"
              strokeDasharray={`${growthPercentage * 2.51} 251`}
              strokeLinecap="round"
              fill="none"
            />
          </svg>
          <div className="absolute text-center">
            <span className="text-xl font-bold text-white block">{growthPercentage}%</span>
            <span className="text-[11px] text-slate-400">Growth</span>
          </div>
        </div>

        <p className="text-xs text-slate-400 mb-3">{companyGrowth}% Company Growth</p>

        <div className="w-full grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 bg-[#151830] p-2.5 rounded-lg">
            <div className="p-2 rounded-lg bg-emerald-500/15 text-emerald-400">
              <DollarSign size={14} />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">2024</span>
              <span className="text-xs font-bold text-white">{yearlyComparison.y2024}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-[#151830] p-2.5 rounded-lg">
            <div className="p-2 rounded-lg bg-rose-500/15 text-rose-400">
              <Wallet size={14} />
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">2025</span>
              <span className="text-xs font-bold text-white">{yearlyComparison.y2025}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}