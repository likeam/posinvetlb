// src/components/Reports/MonthlyReport.jsx
import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import {
  startOfMonth,
  endOfMonth,
  format,
  eachMonthOfInterval,
  subMonths,
} from "date-fns";
import { formatCurrency } from "../../utils/formatters";
import { Download, Calendar } from "lucide-react";

const MonthlyReport = () => {
  const { sales } = useApp();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [monthlyData, setMonthlyData] = useState([]);
  const [summary, setSummary] = useState({
    totalSales: 0,
    averageMonthly: 0,
    bestMonth: null,
    growth: 0,
  });

  useEffect(() => {
    const start = startOfMonth(selectedDate);
    const end = endOfMonth(selectedDate);

    const months = eachMonthOfInterval({
      start: subMonths(selectedDate, 5),
      end: selectedDate,
    });

    const monthData = months.map((month) => {
      const monthStart = startOfMonth(month);
      const monthEnd = endOfMonth(month);

      const monthSales = sales.filter((sale) => {
        const saleDate = new Date(sale.date);
        return saleDate >= monthStart && saleDate <= monthEnd;
      });

      const total = monthSales.reduce((sum, sale) => sum + sale.total, 0);

      return {
        date: month,
        sales: monthSales,
        total: total,
        count: monthSales.length,
      };
    });

    setMonthlyData(monthData);

    const totalSales = monthData.reduce((sum, month) => sum + month.total, 0);
    const averageMonthly = totalSales / monthData.length;
    const bestMonth = monthData.reduce(
      (best, month) => (month.total > best.total ? month : best),
      monthData[0],
    );

    let growth = 0;
    if (monthData.length >= 2) {
      const currentMonth = monthData[monthData.length - 1].total;
      const previousMonth = monthData[monthData.length - 2].total;
      growth =
        previousMonth > 0
          ? ((currentMonth - previousMonth) / previousMonth) * 100
          : 0;
    }

    setSummary({
      totalSales: totalSales,
      averageMonthly: averageMonthly,
      bestMonth: bestMonth,
      growth: growth,
    });
  }, [selectedDate, sales]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold font-urdu">ماہانہ رپورٹ</h1>
        <div className="flex gap-3">
          <div className="relative">
            <input
              type="month"
              value={format(selectedDate, "yyyy-MM")}
              onChange={(e) => setSelectedDate(new Date(e.target.value))}
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          </div>
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg flex items-center gap-2 hover:bg-blue-600"
          >
            <Download className="w-5 h-5" />
            Print Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-green-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">Total (6 Months)</p>
          <p className="text-2xl font-bold text-green-600">
            {formatCurrency(summary.totalSales)}
          </p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">Monthly Average</p>
          <p className="text-2xl font-bold text-blue-600">
            {formatCurrency(summary.averageMonthly)}
          </p>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">Growth Rate</p>
          <p
            className={`text-2xl font-bold ${summary.growth >= 0 ? "text-green-600" : "text-red-600"}`}
          >
            {summary.growth > 0 ? "+" : ""}
            {summary.growth.toFixed(1)}%
          </p>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">Best Month</p>
          <p className="text-sm font-semibold">
            {summary.bestMonth
              ? format(summary.bestMonth.date, "MMMM yyyy")
              : "-"}
          </p>
          <p className="text-lg font-bold text-yellow-600">
            {summary.bestMonth
              ? formatCurrency(summary.bestMonth.total)
              : formatCurrency(0)}
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Month
              </th>
              <th className="px-4 py-3 text-right text-sm font-semibold">
                Total Sales
              </th>
              <th className="px-4 py-3 text-center text-sm font-semibold">
                Transactions
              </th>
              <th className="px-4 py-3 text-right text-sm font-semibold">
                Average per Day
              </th>
              <th className="px-4 py-3 text-right text-sm font-semibold">
                Trend
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {monthlyData.map((month, index) => {
              const previousMonth =
                index > 0 ? monthlyData[index - 1].total : month.total;
              const trend =
                previousMonth > 0
                  ? ((month.total - previousMonth) / previousMonth) * 100
                  : 0;

              return (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-semibold">
                    {format(month.date, "MMMM yyyy")}
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-green-600">
                    {formatCurrency(month.total)}
                  </td>
                  <td className="px-4 py-3 text-center">{month.count}</td>
                  <td className="px-4 py-3 text-right">
                    {formatCurrency(month.total / 30)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={trend >= 0 ? "text-green-600" : "text-red-600"}
                    >
                      {trend > 0 ? "↑" : "↓"} {Math.abs(trend).toFixed(1)}%
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MonthlyReport;
