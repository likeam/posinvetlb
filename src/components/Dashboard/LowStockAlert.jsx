// src/components/Dashboard/LowStockAlert.jsx
import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { AlertTriangle, Package, Plus, ChevronRight } from "lucide-react";
import { formatCurrency } from "../../utils/formatters";

const LowStockAlert = () => {
  const { products } = useApp();
  const [showAll, setShowAll] = useState(false);

  const lowStockProducts = products
    .filter((product) => product.stock > 0 && product.stock <= 10)
    .sort((a, b) => a.stock - b.stock);

  const outOfStockProducts = products
    .filter((product) => product.stock === 0)
    .sort((a, b) => a.name.localeCompare(b.name));

  const displayedLowStock = showAll
    ? lowStockProducts
    : lowStockProducts.slice(0, 5);

  const getStockLevelColor = (stock) => {
    if (stock === 0) return "text-red-600 bg-red-100";
    if (stock <= 3) return "text-orange-600 bg-orange-100";
    if (stock <= 5) return "text-yellow-600 bg-yellow-100";
    return "text-blue-600 bg-blue-100";
  };

  const getStockStatusText = (stock) => {
    if (stock === 0) return "Out of Stock";
    if (stock <= 3) return "Critical";
    if (stock <= 5) return "Low";
    return "Running Low";
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-orange-500" />
          <h2 className="text-xl font-bold font-urdu">لو اسٹاک الرٹ</h2>
        </div>
        <div className="flex gap-2">
          <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-sm">
            {lowStockProducts.length} Low Stock
          </span>
          <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm">
            {outOfStockProducts.length} Out of Stock
          </span>
        </div>
      </div>

      {outOfStockProducts.length > 0 && (
        <div className="mb-6">
          <h3 className="font-semibold text-red-600 mb-3 flex items-center gap-2">
            <Package className="w-4 h-4" />
            Out of Stock Products
          </h3>
          <div className="space-y-2">
            {outOfStockProducts.slice(0, 5).map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg"
              >
                <div>
                  <p className="font-semibold font-urdu">{product.name}</p>
                  <p className="text-xs text-gray-600">
                    {product.categoryName}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-red-600 font-bold">0 in stock</span>
                  <button className="ml-3 text-blue-600 hover:text-blue-800">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {outOfStockProducts.length > 5 && (
              <button className="text-blue-600 text-sm mt-2">
                Show {outOfStockProducts.length - 5} more...
              </button>
            )}
          </div>
        </div>
      )}

      {lowStockProducts.length > 0 && (
        <div>
          <h3 className="font-semibold text-orange-600 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Low Stock Products
          </h3>
          <div className="space-y-3">
            {displayedLowStock.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between p-3 border rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-semibold font-urdu">{product.name}</p>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${getStockLevelColor(product.stock)}`}
                    >
                      {getStockStatusText(product.stock)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Category: {product.categoryName} | Sale Price:{" "}
                    {formatCurrency(product.salePrice)}
                  </p>
                </div>

                <div className="text-right">
                  <p
                    className="text-2xl font-bold"
                    style={{
                      color: product.stock <= 3 ? "#ef4444" : "#f59e0b",
                    }}
                  >
                    {product.stock}
                  </p>
                  <p className="text-xs text-gray-500">units left</p>
                </div>

                <div className="ml-4 flex gap-2">
                  <button className="bg-blue-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-600">
                    Reorder
                  </button>
                </div>
              </div>
            ))}
          </div>

          {lowStockProducts.length > 5 && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="mt-4 text-blue-600 hover:text-blue-800 text-sm flex items-center gap-1"
            >
              {showAll
                ? "Show Less"
                : `Show ${lowStockProducts.length - 5} More`}
              <ChevronRight
                className={`w-4 h-4 transition-transform ${showAll ? "rotate-90" : ""}`}
              />
            </button>
          )}
        </div>
      )}

      {lowStockProducts.length === 0 && outOfStockProducts.length === 0 && (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-green-600" />
          </div>
          <p className="text-gray-600">All products have sufficient stock!</p>
          <p className="text-sm text-gray-400 mt-1">
            No low stock alerts at the moment
          </p>
        </div>
      )}
    </div>
  );
};

export default LowStockAlert;
