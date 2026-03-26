// src/components/POS/ProductGrid.jsx
import React from "react";
import { Plus } from "lucide-react";

const ProductGrid = ({ products, onAddToCart }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map((product) => (
        <div
          key={product.id}
          className="border rounded-lg p-3 hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => onAddToCart(product)}
        >
          <div className="relative">
            <div className="h-32 bg-gray-100 rounded-lg mb-2 flex items-center justify-center">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover rounded-lg"
                />
              ) : (
                <div className="text-4xl">🛒</div>
              )}
            </div>
            {product.stock <= 5 && product.stock > 0 && (
              <span className="absolute top-2 right-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded">
                Low Stock
              </span>
            )}
            {product.stock === 0 && (
              <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                Out of Stock
              </span>
            )}
          </div>

          <h3 className="font-semibold text-gray-800 font-urdu">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500">{product.categoryName}</p>

          <div className="mt-2 flex justify-between items-center">
            <span className="text-lg font-bold text-green-600">
              Rs {product.salePrice.toLocaleString()}
            </span>
            <span
              className={`text-sm ${product.stock > 0 ? "text-blue-600" : "text-red-600"}`}
            >
              Stock: {product.stock}
            </span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            disabled={product.stock === 0}
            className={`mt-2 w-full py-2 rounded-lg flex items-center justify-center gap-2 ${
              product.stock > 0
                ? "bg-blue-500 text-white hover:bg-blue-600"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            <Plus className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
