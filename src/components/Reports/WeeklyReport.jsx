// src/components/Reports/WeeklyReport.jsx
import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { startOfWeek, endOfWeek, format, eachDayOfInterval } from "date-fns";
import { formatCurrency } from "../../utils/formatters";
import { Download, Calendar } from "lucide-react";

const WeeklyReport = () => {
  const { sales } = useApp();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [weeklyData, setWeeklyData] = useState([]);
  const [summary, setSummary] = useState({
    totalSales: 0,
    averageDaily: 0,
    bestDay: null,
    transactionCount: 0,
  });

  useEffect(() => {
    const start = startOfWeek(selectedDate, { weekStartsOn: 1 });
    const end = endOfWeek(selectedDate, { weekStartsOn: 1 });

    const days = eachDayOfInterval({ start, end });

    const weekData = days.map((day) => {
      const daySales = sales.filter((sale) => {
        const saleDate = new Date(sale.date);
        return format(saleDate, "yyyy-MM-dd") === format(day, "yyyy-MM-dd");
      });

      const total = daySales.reduce((sum, sale) => sum + sale.total, 0);

      return {
        date: day,
        sales: daySales,
        total: total,
        count: daySales.length,
      };
    });

    setWeeklyData(weekData);

    const totalSales = weekData.reduce((sum, day) => sum + day.total, 0);
    const averageDaily = totalSales / 7;
    const bestDay = weekData.reduce(
      (best, day) => (day.total > best.total ? day : best),
      weekData[0],
    );

    setSummary({
      totalSales: totalSales,
      averageDaily: averageDaily,
      bestDay: bestDay,
      transactionCount: weekData.reduce((sum, day) => sum + day.count, 0),
    });
  }, [selectedDate, sales]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold font-urdu">ویکلی رپورٹ</h1>
        <div className="flex gap-3">
          <div className="relative">
            <input
              type="week"
              value={format(selectedDate, "yyyy-MM-dd")}
              onChange={(e) => {
                const [year, week] = e.target.value.split("-W");
                const date = new Date(year, 0, 1 + (week - 1) * 7);
                setSelectedDate(date);
              }}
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-green-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">Total Weekly Sales</p>
          <p className="text-2xl font-bold text-green-600">
            {formatCurrency(summary.totalSales)}
          </p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">Average Daily Sales</p>
          <p className="text-2xl font-bold text-blue-600">
            {formatCurrency(summary.averageDaily)}
          </p>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">Total Transactions</p>
          <p className="text-2xl font-bold text-purple-600">
            {summary.transactionCount}
          </p>
        </div>
      </div>

      {summary.bestDay && (
        <div className="bg-yellow-50 p-4 rounded-lg mb-8">
          <p className="text-sm text-gray-600">Best Day</p>
          <p className="text-lg font-semibold">
            {format(summary.bestDay.date, "EEEE, MMMM d, yyyy")}
          </p>
          <p className="text-2xl font-bold text-yellow-600">
            {formatCurrency(summary.bestDay.total)}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
        {weeklyData.map((day, index) => (
          <div key={index} className="border rounded-lg p-3 text-center">
            <p className="font-semibold text-sm">{format(day.date, "EEE")}</p>
            <p className="text-xs text-gray-500">{format(day.date, "MMM d")}</p>
            <p className="text-lg font-bold text-green-600 mt-2">
              {formatCurrency(day.total)}
            </p>
            <p className="text-xs text-gray-500 mt-1">{day.count} sales</p>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">Daily Breakdown</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold">
                  Date
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold">
                  Day
                </th>
                <th className="px-4 py-3 text-right text-sm font-semibold">
                  Total Sales
                </th>
                <th className="px-4 py-3 text-center text-sm font-semibold">
                  Transactions
                </th>
                <th className="px-4 py-3 text-right text-sm font-semibold">
                  Average per Transaction
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {weeklyData.map((day, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    {format(day.date, "MMMM d, yyyy")}
                  </td>
                  <td className="px-4 py-3">{format(day.date, "EEEE")}</td>
                  <td className="px-4 py-3 text-right font-semibold">
                    {formatCurrency(day.total)}
                  </td>
                  <td className="px-4 py-3 text-center">{day.count}</td>
                  <td className="px-4 py-3 text-right">
                    {day.count > 0
                      ? formatCurrency(day.total / day.count)
                      : formatCurrency(0)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default WeeklyReport;
