// src/hooks/useTransactions.js
import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { getDateRange } from "../utils/dateUtils";

export const useTransactions = (range = "daily") => {
  const { sales, purchases } = useApp();
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    totalSales: 0,
    totalPurchases: 0,
    profit: 0,
    transactionCount: 0,
  });

  useEffect(() => {
    const { start, end } = getDateRange(range);

    const filteredSales = sales.filter((sale) => {
      const saleDate = new Date(sale.date);
      return saleDate >= start && saleDate <= end;
    });

    const filteredPurchases = purchases.filter((purchase) => {
      const purchaseDate = new Date(purchase.date);
      return purchaseDate >= start && purchaseDate <= end;
    });

    const allTransactions = [
      ...filteredSales.map((s) => ({ ...s, type: "sale" })),
      ...filteredPurchases.map((p) => ({ ...p, type: "purchase" })),
    ].sort((a, b) => new Date(b.date) - new Date(a.date));

    setTransactions(allTransactions);

    const totalSales = filteredSales.reduce((sum, sale) => sum + sale.total, 0);
    const totalPurchases = filteredPurchases.reduce(
      (sum, purchase) => sum + purchase.total,
      0,
    );

    setSummary({
      totalSales,
      totalPurchases,
      profit: totalSales - totalPurchases,
      transactionCount: allTransactions.length,
    });
  }, [sales, purchases, range]);

  return { transactions, summary };
};
