// src/hooks/useReports.js
import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { startOfDay, endOfDay, eachDayOfInterval, subDays } from "date-fns";

export const useReports = () => {
  const { sales, purchases } = useApp();
  const [dailyReport, setDailyReport] = useState([]);
  const [weeklyReport, setWeeklyReport] = useState([]);
  const [monthlyReport, setMonthlyReport] = useState([]);

  useEffect(() => {
    generateDailyReport();
    generateWeeklyReport();
    generateMonthlyReport();
  }, [sales, purchases]);

  const generateDailyReport = () => {
    const last7Days = eachDayOfInterval({
      start: subDays(new Date(), 6),
      end: new Date(),
    });

    const report = last7Days.map((day) => {
      const start = startOfDay(day);
      const end = endOfDay(day);

      const daySales = sales.filter((sale) => {
        const saleDate = new Date(sale.date);
        return saleDate >= start && saleDate <= end;
      });

      const dayPurchases = purchases.filter((purchase) => {
        const purchaseDate = new Date(purchase.date);
        return purchaseDate >= start && purchaseDate <= end;
      });

      return {
        date: day,
        sales: daySales.reduce((sum, s) => sum + s.total, 0),
        purchases: dayPurchases.reduce((sum, p) => sum + p.total, 0),
        profit:
          daySales.reduce((sum, s) => sum + s.total, 0) -
          dayPurchases.reduce((sum, p) => sum + p.total, 0),
        transactionCount: daySales.length + dayPurchases.length,
      };
    });

    setDailyReport(report);
  };

  const generateWeeklyReport = () => {
    // Implementation for weekly report
    const weeks = [];
    for (let i = 0; i < 4; i++) {
      const weekStart = subDays(new Date(), i * 7 + 7);
      const weekEnd = subDays(new Date(), i * 7);

      const weekSales = sales.filter((sale) => {
        const saleDate = new Date(sale.date);
        return saleDate >= weekStart && saleDate <= weekEnd;
      });

      weeks.push({
        week: i + 1,
        start: weekStart,
        end: weekEnd,
        totalSales: weekSales.reduce((sum, s) => sum + s.total, 0),
        count: weekSales.length,
      });
    }

    setWeeklyReport(weeks);
  };

  const generateMonthlyReport = () => {
    // Implementation for monthly report
    const months = [];
    for (let i = 0; i < 6; i++) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);

      const monthSales = sales.filter((sale) => {
        const saleDate = new Date(sale.date);
        return (
          saleDate.getMonth() === date.getMonth() &&
          saleDate.getFullYear() === date.getFullYear()
        );
      });

      months.push({
        month: date.toLocaleString("default", { month: "long" }),
        year: date.getFullYear(),
        totalSales: monthSales.reduce((sum, s) => sum + s.total, 0),
        count: monthSales.length,
      });
    }

    setMonthlyReport(months);
  };

  return {
    dailyReport,
    weeklyReport,
    monthlyReport,
    refreshReports: () => {
      generateDailyReport();
      generateWeeklyReport();
      generateMonthlyReport();
    },
  };
};
