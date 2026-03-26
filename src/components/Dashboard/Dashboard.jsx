// src/components/Dashboard/Dashboard.jsx
import React from "react";
import StatsCards from "./StatsCards";
import RecentTransactions from "./RecentTransactions";
import LowStockAlert from "./LowStockAlert";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-urdu mb-2">ڈیش بورڈ</h1>
        <p className="text-gray-600">
          Welcome to Grocery Store Management System
        </p>
      </div>

      <StatsCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentTransactions />
        <LowStockAlert />
      </div>
    </div>
  );
};

export default Dashboard;
