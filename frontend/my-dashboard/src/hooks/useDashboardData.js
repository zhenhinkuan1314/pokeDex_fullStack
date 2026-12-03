import { useState, useEffect } from 'react';
import { dashboardService } from '../api/dashboardService';

const FALLBACK_DATA = {
  kpis: {
    visitors: { value: '1.5M', change: '+23%', isPositive: true },
    orders: { value: '276k', change: '+35%', isPositive: true },
    sales: { value: '$4,679', change: '+28%', isPositive: true },
    revenue: { value: '$2,579', change: '-16%', isPositive: false },
  },
  revenueChart: [
    { month: 'Jan', y2024: 18, y2023: -12 },
    { month: 'Feb', y2024: 12, y2023: -18 },
    { month: 'Mar', y2024: 22, y2023: -10 },
    { month: 'Apr', y2024: 34, y2023: -16 },
    { month: 'May', y2024: 20, y2023: -8 },
    { month: 'Jun', y2024: 14, y2023: -15 },
    { month: 'Jul', y2024: 16, y2023: -14 },
  ],
  growthPercentage: 78,
  companyGrowth: 62,
  yearlyComparison: { y2024: '$32.5k', y2025: '$20.3k' },
  orderStats: {
    totalSalesLabel: '42.82k Total Sales',
    totalOrders: '8,258',
    weeklyPercent: 38,
    categories: [
      { name: 'Chair', sub: 'Armchair, Recliner, Rocking Chair', value: '82.5k', color: '#818cf8' },
      { name: 'Bed', sub: 'Canopy, Platform, Bunk, Murphy', value: '23.8k', color: '#4ade80' },
      { name: 'Table', sub: 'Dining, Coffee, Console, Study', value: '849k', color: '#38bdf8' },
      { name: 'Table', sub: 'Dining, Coffee, Console, Study', value: '849k', color: '#fbbf24' },
    ],
  },
  incomeSeries: [
    { month: 'Jan', value: 24 },
    { month: 'Feb', value: 38 },
    { month: 'Mar', value: 27 },
    { month: 'Apr', value: 52 },
    { month: 'May', value: 36 },
    { month: 'Jun', value: 45 },
  ],
  traffic: [
    { name: 'Chrome', visits: '8.92k', percent: 64.75, color: '#4ade80' },
    { name: 'Safari', visits: '1.29k', percent: 18.43, color: '#6366f1' },
    { name: 'Firefox', visits: '328', percent: 8.37, color: '#38bdf8' },
    { name: 'Edge', visits: '142', percent: 6.12, color: '#818cf8' },
    { name: 'Opera', visits: '82', percent: 2.12, color: '#f87171' },
    { name: 'UC Browser', visits: '328', percent: 20.14, color: '#fbbf24' },
  ],
};

export function useDashboardData(selectedYear) {
  const [data, setData] = useState(FALLBACK_DATA);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    dashboardService
      .getSummary(selectedYear)
      .then((res) => {
        if (isMounted && res) {
          setData(res);
          setError(null);
        }
      })
      .catch(() => {
        // Keeps FALLBACK_DATA active if C# server is offline during UI dev
        if (isMounted) setError('Using offline preview data (C# API unreachable)');
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [selectedYear]);

  return { data, loading, error };
}