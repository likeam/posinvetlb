// src/components/Dashboard/RecentTransactions.jsx
import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { formatCurrency, formatDateTime } from "../../utils/formatters";
import { ChevronRight, TrendingUp, TrendingDown } from "lucide-react";

const RecentTransactions = () => {
  const { sales, purchases } = useApp();
  const [recentTransactions, setRecentTransactions] = useState([]);

  useEffect(() => {
    const allTransactions = [
      ...sales.map((sale) => ({
        ...sale,
        type: "sale",
        icon: TrendingUp,
        iconColor: "text-green-600",
        bgColor: "bg-green-100",
        title: "Sale",
      })),
      ...purchases.map((purchase) => ({
        ...purchase,
        type: "purchase",
        icon: TrendingDown,
        iconColor: "text-red-600",
        bgColor: "bg-red-100",
        title: "Purchase",
      })),
    ]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 10);

    setRecentTransactions(allTransactions);
  }, [sales, purchases]);

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold font-urdu">حالیہ لین دین</h2>
        <button className="text-blue-600 hover:text-blue-800 text-sm flex items-center gap-1">
          View All
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-4">
        {recentTransactions.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <p>No transactions found</p>
          </div>
        ) : (
          recentTransactions.map((transaction, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className={`${transaction.bgColor} p-2 rounded-full`}>
                  <transaction.icon
                    className={`w-5 h-5 ${transaction.iconColor}`}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold font-urdu">
                      {transaction.title}
                    </span>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${getStatusColor(transaction.status)}`}
                    >
                      {transaction.status || "pending"}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">
                    {transaction.invoiceNo} • {formatDateTime(transaction.date)}
                  </p>
                  <p className="text-xs text-gray-400">
                    {transaction.type === "sale"
                      ? transaction.clientId
                        ? `Client #${transaction.clientId}`
                        : "Walk-in Customer"
                      : transaction.supplierId
                        ? `Supplier #${transaction.supplierId}`
                        : "Unknown Supplier"}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p
                  className={`font-bold ${transaction.type === "sale" ? "text-green-600" : "text-red-600"}`}
                >
                  {transaction.type === "sale" ? "+" : "-"}
                  {formatCurrency(transaction.total)}
                </p>
                {transaction.balance > 0 && (
                  <p className="text-xs text-red-600 mt-1">
                    Due: {formatCurrency(transaction.balance)}
                  </p>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentTransactions;
