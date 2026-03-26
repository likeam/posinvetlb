// src/components/Dashboard/StatsCards.jsx
import React from "react";
import { useApp } from "../../context/AppContext";
import {
  ShoppingCart,
  Package,
  Users,
  DollarSign,
  TrendingUp,
  AlertCircle,
} from "lucide-react";
import { formatCurrency } from "../../utils/formatters";

const StatsCards = () => {
  const { products, sales, clients, suppliers } = useApp();

  // Calculate today's sales
  const today = new Date().toDateString();
  const todaySales = sales.filter(
    (sale) => new Date(sale.date).toDateString() === today,
  );
  const todayRevenue = todaySales.reduce((sum, sale) => sum + sale.total, 0);

  // Calculate total inventory value
  const totalInventoryValue = products.reduce(
    (sum, product) => sum + product.purchasePrice * product.stock,
    0,
  );

  // Calculate low stock products (less than 10 items)
  const lowStockCount = products.filter(
    (product) => product.stock > 0 && product.stock <= 10,
  ).length;

  // Calculate out of stock products
  const outOfStockCount = products.filter(
    (product) => product.stock === 0,
  ).length;

  // Calculate total clients with balance
  const clientsWithBalance = clients.filter(
    (client) => (client.balance || 0) > 0,
  ).length;
  const totalClientBalance = clients.reduce(
    (sum, client) => sum + (client.balance || 0),
    0,
  );

  // Calculate monthly revenue (current month)
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const monthlySales = sales.filter((sale) => {
    const saleDate = new Date(sale.date);
    return (
      saleDate.getMonth() === currentMonth &&
      saleDate.getFullYear() === currentYear
    );
  });
  const monthlyRevenue = monthlySales.reduce(
    (sum, sale) => sum + sale.total,
    0,
  );

  const stats = [
    {
      title: "آج کی فروخت",
      value: formatCurrency(todayRevenue),
      icon: ShoppingCart,
      color: "bg-blue-500",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600",
      subText: `${todaySales.length} transactions`,
    },
    {
      title: "ماہانہ فروخت",
      value: formatCurrency(monthlyRevenue),
      icon: TrendingUp,
      color: "bg-green-500",
      bgColor: "bg-green-50",
      textColor: "text-green-600",
      subText: `${monthlySales.length} transactions`,
    },
    {
      title: "پروڈکٹس",
      value: products.length,
      icon: Package,
      color: "bg-purple-500",
      bgColor: "bg-purple-50",
      textColor: "text-purple-600",
      subText: `${lowStockCount} low stock, ${outOfStockCount} out of stock`,
    },
    {
      title: "انوینٹری ویلیو",
      value: formatCurrency(totalInventoryValue),
      icon: DollarSign,
      color: "bg-yellow-500",
      bgColor: "bg-yellow-50",
      textColor: "text-yellow-600",
      subText: `${products.length} total products`,
    },
    {
      title: "کلائنٹس",
      value: clients.length,
      icon: Users,
      color: "bg-indigo-500",
      bgColor: "bg-indigo-50",
      textColor: "text-indigo-600",
      subText: `${clientsWithBalance} with balance`,
    },
    {
      title: "کلائنٹ بیلنس",
      value: formatCurrency(totalClientBalance),
      icon: AlertCircle,
      color: "bg-red-500",
      bgColor: "bg-red-50",
      textColor: "text-red-600",
      subText: `Due from ${clientsWithBalance} clients`,
    },
    {
      title: "سپلائرز",
      value: suppliers.length,
      icon: Users,
      color: "bg-teal-500",
      bgColor: "bg-teal-50",
      textColor: "text-teal-600",
      subText: "Active suppliers",
    },
    {
      title: "کل فروخت",
      value: sales.length,
      icon: ShoppingCart,
      color: "bg-pink-500",
      bgColor: "bg-pink-50",
      textColor: "text-pink-600",
      subText: "All time sales",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 transform hover:scale-105"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`${stat.bgColor} p-3 rounded-lg`}>
              <stat.icon className={`w-6 h-6 ${stat.textColor}`} />
            </div>
            <span
              className={`text-xs font-semibold px-2 py-1 rounded-full ${stat.bgColor} ${stat.textColor}`}
            >
              {stat.subText}
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium mb-1 font-urdu">
            {stat.title}
          </h3>
          <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
