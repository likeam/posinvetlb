// src/components/Layout/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import {
  ShoppingCart,
  Package,
  Users,
  Truck,
  BarChart3,
  Settings,
  LayoutDashboard,
  FolderTree,
} from "lucide-react";

const Sidebar = () => {
  const menuItems = [
    {
      path: "/pos",
      icon: ShoppingCart,
      label: "پوائنٹ آف سیل",
      labelUr: "POS",
    },
    {
      path: "/inventory",
      icon: Package,
      label: "انوینٹری",
      labelUr: "Inventory",
    },
    {
      path: "/categories",
      icon: FolderTree,
      label: "کیٹیگریز",
      labelUr: "Categories",
    },
    { path: "/clients", icon: Users, label: "کلائنٹس", labelUr: "Clients" },
    { path: "/suppliers", icon: Truck, label: "سپلائرز", labelUr: "Suppliers" },
    {
      path: "/reports/daily",
      icon: BarChart3,
      label: "رپورٹس",
      labelUr: "Reports",
    },
  ];

  return (
    <aside className="w-64 bg-gradient-to-b from-blue-900 to-blue-800 text-white shadow-xl">
      <div className="p-4 border-b border-blue-700">
        <h1 className="text-xl font-bold font-urdu text-center">
          گروسری اسٹور
        </h1>
        <p className="text-sm text-center text-blue-200 mt-1">POS System</p>
      </div>
      <nav className="mt-6">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-6 py-3 text-gray-100 hover:bg-blue-700 transition-colors ${
                isActive ? "bg-blue-700 border-r-4 border-yellow-400" : ""
              }`
            }
          >
            <item.icon className="w-5 h-5 mr-3" />
            <span className="font-urdu">{item.label}</span>
            <span className="text-xs ml-2 text-blue-200">({item.labelUr})</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
