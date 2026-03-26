// src/components/Suppliers/SupplierLedger.jsx
import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { X, Download } from "lucide-react";
import { formatCurrency, formatDateTime } from "../../utils/formatters";

const SupplierLedger = ({ supplier, onClose }) => {
  const { purchases } = useApp();
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    // Get all transactions for this supplier
    const supplierPurchases = purchases.filter(
      (purchase) => purchase.supplierId === supplier.id,
    );
    const formattedTransactions = supplierPurchases.flatMap((purchase) => [
      {
        date: purchase.date,
        type: "purchase",
        description: `Purchase Invoice ${purchase.invoiceNo}`,
        amount: purchase.total,
        balance: purchase.balance,
        status: purchase.status,
      },
    ]);
    setTransactions(
      formattedTransactions.sort((a, b) => new Date(b.date) - new Date(a.date)),
    );
  }, [supplier, purchases]);

  const totalPurchases = transactions
    .filter((t) => t.type === "purchase")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalPaid = transactions
    .filter((t) => t.type === "payment")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-2xl font-bold font-urdu">{supplier.name}</h2>
            <p className="text-sm text-gray-500">Ledger Statement</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => window.print()}
              className="p-2 text-gray-600 hover:text-gray-800"
            >
              <Download className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Total Purchases</p>
            <p className="text-2xl font-bold text-blue-600">
              {formatCurrency(totalPurchases)}
            </p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Total Paid</p>
            <p className="text-2xl font-bold text-green-600">
              {formatCurrency(totalPaid)}
            </p>
          </div>
          <div
            className={`${supplier.balance > 0 ? "bg-red-50" : "bg-green-50"} p-4 rounded-lg`}
          >
            <p className="text-sm text-gray-600">Current Balance</p>
            <p
              className={`text-2xl font-bold ${supplier.balance > 0 ? "text-red-600" : "text-green-600"}`}
            >
              {formatCurrency(supplier.balance || 0)}
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold">
                  Date
                </th>
                <th className="px-4 py-3 text-left text-sm font-semibold">
                  Description
                </th>
                <th className="px-4 py-3 text-right text-sm font-semibold">
                  Amount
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
              {transactions.map((transaction, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm">
                    {formatDateTime(transaction.date)}
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <span className="font-urdu">
                        {transaction.description}
                      </span>
                      <span
                        className={`ml-2 text-xs px-2 py-1 rounded ${
                          transaction.type === "purchase"
                            ? "bg-purple-100 text-purple-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {transaction.type}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right font-semibold">
                    {formatCurrency(transaction.amount)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {formatCurrency(transaction.balance)}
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
          </table>
        </div>
      </div>
    </div>
  );
};

export default SupplierLedger;
