// src/App.jsx (Updated)
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AppProvider } from "./context/AppContext";
import DashboardLayout from "./components/Layout/DashboardLayout";
import POSSystem from "./components/POS/POSSystem";
import ProductList from "./components/Inventory/ProductList";
import CategoryManager from "./components/Inventory/CategoryManager";
import ClientList from "./components/Clients/ClientList";
import SupplierList from "./components/Suppliers/SupplierList";
import DailyReport from "./components/Reports/DailyReport";
import WeeklyReport from "./components/Reports/WeeklyReport";
import MonthlyReport from "./components/Reports/MonthlyReport";
import TransactionReport from "./components/Reports/TransactionReport";
import Dashboard from "./components/Dashboard/Dashboard";

function App() {
  return (
    <AppProvider>
      <Router>
        <Toaster position="top-right" />
        <Routes>
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<Navigate to="/dashboard" />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="pos" element={<POSSystem />} />
            <Route path="inventory" element={<ProductList />} />
            <Route path="categories" element={<CategoryManager />} />
            <Route path="clients" element={<ClientList />} />
            <Route path="suppliers" element={<SupplierList />} />
            <Route path="reports/daily" element={<DailyReport />} />
            <Route path="reports/weekly" element={<WeeklyReport />} />
            <Route path="reports/monthly" element={<MonthlyReport />} />
            <Route
              path="reports/transactions"
              element={<TransactionReport />}
            />
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
