import React, { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import Topbar from '../components/layout/Topbar';
import { KpiGrid, PromoBanner } from '../components/dashboard/KpiGrid';
import TotalRevenueCard from '../components/dashboard/TotalRevenueCard';
import {
  OrderStatisticsCard,
  IncomeChartCard,
  TrafficSourceCard,
} from '../components/dashboard/BottomWidgets';
import { useDashboardData } from '../hooks/useDashboardData';

export default function DashboardPage() {
  const [selectedYear, setSelectedYear] = useState(2024);
  const { data, loading, error } = useDashboardData(selectedYear);

  return (


      <main className="flex-1 p-6 space-y-6 overflow-y-auto">

        {error && (
          <div className="bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs px-4 py-2 rounded-lg">
            {error}
          </div>
        )}

        {/* Row 1: 2x2 KPIs + Promo Banner */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-6">
            <KpiGrid kpis={data.kpis} />
          </div>
          <div className="xl:col-span-6">
            <PromoBanner onAction={() => console.log('Navigate to top product')} />
          </div>
        </div>

        {/* Row 2: Total Revenue + Growth Gauge */}
        <TotalRevenueCard
          chartData={data.revenueChart}
          year={selectedYear}
          onYearChange={setSelectedYear}
          growthPercentage={data.growthPercentage}
          companyGrowth={data.companyGrowth}
          yearlyComparison={data.yearlyComparison}
        />

        {/* Row 3: 3-Column Analytics Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <OrderStatisticsCard stats={data.orderStats} />
          <IncomeChartCard initialSeries={data.incomeSeries} />
          <TrafficSourceCard initialTraffic={data.traffic} />
        </div>

        <footer className="text-center text-xs text-slate-500 pt-2">
          © {new Date().getFullYear()} All Rights Reserved
        </footer>
      </main>
  );
}