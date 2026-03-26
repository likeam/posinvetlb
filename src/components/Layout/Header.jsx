// src/components/Layout/Header.jsx
import React, { useState } from "react";
import { Bell, User, LogOut, Settings, Moon, Sun } from "lucide-react";
import { formatDateTime } from "../../utils/formatters";

const Header = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <header className="bg-white shadow-md px-6 py-3 flex justify-between items-center">
      <div className="flex items-center space-x-4">
        <h2 className="text-xl font-semibold text-gray-800 font-urdu">
          خوش آمدید
        </h2>
        <p className="text-sm text-gray-500">{formatDateTime(new Date())}</p>
      </div>

      <div className="flex items-center space-x-4">
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          {isDarkMode ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>

        <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <User className="w-5 h-5" />
            <span className="text-sm">Admin</span>
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border z-50">
              <button className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </button>
              <button className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center text-red-600">
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
