// src/components/Reports/DailyReport.jsx
import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { startOfDay, endOfDay, format } from "date-fns";
import { formatCurrency } from "../../utils/formatters";
import { Download, Calendar } from "lucide-react";

const DailyReport = () => {
  const { sales, purchases } = useApp();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [dailySales, setDailySales] = useState([]);
  const [dailyPurchases, setDailyPurchases] = useState([]);
  const [summary, setSummary] = useState({
    totalSales: 0,
    totalPurchases: 0,
    profit: 0,
    transactionCount: 0,
  });

  useEffect(() => {
    const start = startOfDay(selectedDate);
    const end = endOfDay(selectedDate);

    const filteredSales = sales.filter((sale) => {
      const saleDate = new Date(sale.date);
      return saleDate >= start && saleDate <= end;
    });

    const filteredPurchases = purchases.filter((purchase) => {
      const purchaseDate = new Date(purchase.date);
      return purchaseDate >= start && purchaseDate <= end;
    });

    setDailySales(filteredSales);
    setDailyPurchases(filteredPurchases);

    const totalSalesAmount = filteredSales.reduce(
      (sum, sale) => sum + sale.total,
      0,
    );
    const totalPurchasesAmount = filteredPurchases.reduce(
      (sum, purchase) => sum + purchase.total,
      0,
    );

    setSummary({
      totalSales: totalSalesAmount,
      totalPurchases: totalPurchasesAmount,
      profit: totalSalesAmount - totalPurchasesAmount,
      transactionCount: filteredSales.length,
    });
  }, [selectedDate, sales, purchases]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold font-urdu">ڈیلی رپورٹ</h1>
        <div className="flex gap-3">
          <div className="relative">
            <input
              type="date"
              value={format(selectedDate, "yyyy-MM-dd")}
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
          <p className="text-sm text-gray-600">Total Sales</p>
          <p className="text-2xl font-bold text-green-600">
            {formatCurrency(summary.totalSales)}
          </p>
        </div>
        <div className="bg-red-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">Total Purchases</p>
          <p className="text-2xl font-bold text-red-600">
            {formatCurrency(summary.totalPurchases)}
          </p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">Profit/Loss</p>
          <p
            className={`text-2xl font-bold ${summary.profit >= 0 ? "text-blue-600" : "text-red-600"}`}
          >
            {formatCurrency(summary.profit)}
          </p>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">Transactions</p>
          <p className="text-2xl font-bold text-purple-600">
            {summary.transactionCount}
          </p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">Sales Transactions</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold">
                  Invoice No
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold">
                  Time
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold">
                  Client
                </th>
                <th className="px-4 py-3 text-right text-sm font-semibold">
                  Amount
                </th>
                <th className="px-4 py-3 text-center text-sm font-semibold">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {dailySales.map((sale) => (
                <tr key={sale.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">{sale.invoiceNo}</td>
                  <td className="px-4 py-3">
                    {format(new Date(sale.date), "hh:mm a")}
                  </td>
                  <td className="px-4 py-3">
                    {sale.clientId ? `Client #${sale.clientId}` : "Walk-in"}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold">
                    {formatCurrency(sale.total)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        sale.status === "completed"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {sale.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">Purchase Transactions</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold">
                  Invoice No
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold">
                  Time
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold">
                  Supplier
                </th>
                <th className="px-4 py-3 text-right text-sm font-semibold">
                  Amount
                </th>
                <th className="px-4 py-3 text-center text-sm font-semibold">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {dailyPurchases.map((purchase) => (
                <tr key={purchase.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">{purchase.invoiceNo}</td>
                  <td className="px-4 py-3">
                    {format(new Date(purchase.date), "hh:mm a")}
                  </td>
                  <td className="px-4 py-3">
                    {purchase.supplierId
                      ? `Supplier #${purchase.supplierId}`
                      : "Unknown"}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold">
                    {formatCurrency(purchase.total)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        purchase.status === "completed"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {purchase.status}
                    </span>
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

export default DailyReport;
