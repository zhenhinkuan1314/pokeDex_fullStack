import axiosClient from './axiosClient';

export const dashboardService = {
  // Fetches all widgets in one call, or split them if endpoints are separate
  getSummary: (year = 2024) => axiosClient.get(`/dashboard/summary?year=${year}`),
  getIncomeStats: (tab = 'income') => axiosClient.get(`/dashboard/financials?type=${tab}`),
  getTrafficStats: (category = 'browser') => axiosClient.get(`/dashboard/traffic?by=${category}`),
};