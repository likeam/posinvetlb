// src/components/Reports/TransactionReport.jsx
import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { formatCurrency, formatDateTime } from "../../utils/formatters";
import { Download, Search, Filter } from "lucide-react";

const TransactionReport = () => {
  const { sales, purchases } = useApp();
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [filters, setFilters] = useState({
    type: "all",
    startDate: "",
    endDate: "",
    search: "",
  });

  useEffect(() => {
    const allTransactions = [
      ...sales.map((sale) => ({
        ...sale,
        transactionType: "sale",
        partyName: sale.clientId
          ? `Client #${sale.clientId}`
          : "Walk-in Customer",
      })),
      ...purchases.map((purchase) => ({
        ...purchase,
        transactionType: "purchase",
        partyName: purchase.supplierId
          ? `Supplier #${purchase.supplierId}`
          : "Unknown Supplier",
      })),
    ].sort((a, b) => new Date(b.date) - new Date(a.date));

    setTransactions(allTransactions);
    setFilteredTransactions(allTransactions);
  }, [sales, purchases]);

  useEffect(() => {
    let filtered = [...transactions];

    if (filters.type !== "all") {
      filtered = filtered.filter((t) => t.transactionType === filters.type);
    }

    if (filters.startDate) {
      filtered = filtered.filter(
        (t) => new Date(t.date) >= new Date(filters.startDate),
      );
    }

    if (filters.endDate) {
      filtered = filtered.filter(
        (t) => new Date(t.date) <= new Date(filters.endDate),
      );
    }

    if (filters.search) {
      filtered = filtered.filter(
        (t) =>
          t.invoiceNo?.toLowerCase().includes(filters.search.toLowerCase()) ||
          t.partyName?.toLowerCase().includes(filters.search.toLowerCase()),
      );
    }

    setFilteredTransactions(filtered);
  }, [filters, transactions]);

  const handlePrint = () => {
    window.print();
  };

  const totalAmount = filteredTransactions.reduce((sum, t) => sum + t.total, 0);
  const totalSales = filteredTransactions
    .filter((t) => t.transactionType === "sale")
    .reduce((sum, t) => sum + t.total, 0);
  const totalPurchases = filteredTransactions
    .filter((t) => t.transactionType === "purchase")
    .reduce((sum, t) => sum + t.total, 0);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold font-urdu">ٹرانزیکشن رپورٹ</h1>
        <button
          onClick={handlePrint}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg flex items-center gap-2 hover:bg-blue-600"
        >
          <Download className="w-5 h-5" />
          Print Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">Total Sales</p>
          <p className="text-2xl font-bold text-green-600">
            {formatCurrency(totalSales)}
          </p>
        </div>
        <div className="bg-red-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">Total Purchases</p>
          <p className="text-2xl font-bold text-red-600">
            {formatCurrency(totalPurchases)}
          </p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600">Net Balance</p>
          <p
            className={`text-2xl font-bold ${totalSales - totalPurchases >= 0 ? "text-blue-600" : "text-red-600"}`}
          >
            {formatCurrency(totalSales - totalPurchases)}
          </p>
        </div>
      </div>

      <div className="bg-gray-50 p-4 rounded-lg mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Transactions</option>
              <option value="sale">Sales Only</option>
              <option value="purchase">Purchases Only</option>
            </select>
          </div>

          <div className="relative">
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) =>
                setFilters({ ...filters, startDate: e.target.value })
              }
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Start Date"
            />
          </div>

          <div className="relative">
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) =>
                setFilters({ ...filters, endDate: e.target.value })
              }
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="End Date"
            />
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) =>
                setFilters({ ...filters, search: e.target.value })
              }
              placeholder="Search by invoice or party..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Date & Time
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Invoice No
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Type
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Party
              </th>
              <th className="px-4 py-3 text-right text-sm font-semibold">
                Amount
              </th>
              <th className="px-4 py-3 text-right text-sm font-semibold">
                Paid
              </th>
              <th className="px-4 py-3 text-right text-sm font-semibold">
                Balance
              </th>
              <th className="px-4 py-3 text-center text-sm font-semibold">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredTransactions.map((transaction) => (
              <tr key={transaction.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm">
                  {formatDateTime(transaction.date)}
                </td>
                <td className="px-4 py-3 font-mono text-sm">
                  {transaction.invoiceNo}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      transaction.transactionType === "sale"
                        ? "bg-green-100 text-green-800"
                        : "bg-purple-100 text-purple-800"
                    }`}
                  >
                    {transaction.transactionType === "sale"
                      ? "Sale"
                      : "Purchase"}
                  </span>
                </td>
                <td className="px-4 py-3 font-urdu">{transaction.partyName}</td>
                <td className="px-4 py-3 text-right font-semibold">
                  {formatCurrency(transaction.total)}
                </td>
                <td className="px-4 py-3 text-right">
                  {formatCurrency(transaction.paid || 0)}
                </td>
                <td
                  className={`px-4 py-3 text-right font-semibold ${
                    (transaction.balance || 0) > 0
                      ? "text-red-600"
                      : "text-green-600"
                  }`}
                >
                  {formatCurrency(Math.abs(transaction.balance || 0))}
                </td>
                <td className="px-4 py-3 text-center">
                  <span
                    className={`text-xs px-2 py-1 rounded ${
                      transaction.status === "completed"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {transaction.status || "pending"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-gray-50 font-bold">
            <tr>
              <td colSpan="4" className="px-4 py-3 text-right">
                Total:
              </td>
              <td className="px-4 py-3 text-right">
                {formatCurrency(totalAmount)}
              </td>
              <td className="px-4 py-3 text-right">
                {formatCurrency(
                  filteredTransactions.reduce(
                    (sum, t) => sum + (t.paid || 0),
                    0,
                  ),
                )}
              </td>
              <td className="px-4 py-3 text-right">
                {formatCurrency(
                  filteredTransactions.reduce(
                    (sum, t) => sum + (t.balance || 0),
                    0,
                  ),
                )}
              </td>
              <td></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};

export default TransactionReport;
