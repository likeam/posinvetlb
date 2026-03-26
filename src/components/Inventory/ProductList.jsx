// src/components/Inventory/ProductList.jsx
import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import AddProductModal from "./AddProductModal";
import { Search, Edit, Trash2, Plus } from "lucide-react";
import { formatCurrency } from "../../utils/formatters";

const ProductList = () => {
  const { products, categories, subcategories, deleteProduct } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.barcode?.includes(searchTerm),
  );

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await deleteProduct(id);
    }
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find((c) => c.id === categoryId);
    return category?.name || "Uncategorized";
  };

  const getSubCategoryName = (subCategoryId) => {
    const subcategory = subcategories.find((s) => s.id === subCategoryId);
    return subcategory?.name || "-";
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold font-urdu">پروڈکٹس کی فہرست</h1>
        <button
          onClick={() => {
            setEditingProduct(null);
            setShowAddModal(true);
          }}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-600"
        >
          <Plus className="w-5 h-5" />
          Add Product
        </button>
      </div>

      <div className="mb-4 relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Product Name
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Category
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Subcategory
              </th>
              <th className="px-4 py-3 text-right text-sm font-semibold">
                Purchase Price
              </th>
              <th className="px-4 py-3 text-right text-sm font-semibold">
                Sale Price
              </th>
              <th className="px-4 py-3 text-center text-sm font-semibold">
                Stock
              </th>
              <th className="px-4 py-3 text-center text-sm font-semibold">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredProducts.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div>
                    <div className="font-medium font-urdu">{product.name}</div>
                    {product.barcode && (
                      <div className="text-xs text-gray-500">
                        Code: {product.barcode}
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-4 py-3">
                  {getCategoryName(product.categoryId)}
                </td>
                <td className="px-4 py-3">
                  {getSubCategoryName(product.subCategoryId)}
                </td>
                <td className="px-4 py-3 text-right">
                  {formatCurrency(product.purchasePrice)}
                </td>
                <td className="px-4 py-3 text-right font-semibold text-green-600">
                  {formatCurrency(product.salePrice)}
                </td>
                <td
                  className={`px-4 py-3 text-center font-semibold ${
                    product.stock === 0
                      ? "text-red-600"
                      : product.stock < 10
                        ? "text-orange-600"
                        : "text-blue-600"
                  }`}
                >
                  {product.stock}
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => {
                        setEditingProduct(product);
                        setShowAddModal(true);
                      }}
                      className="p-1 text-blue-600 hover:text-blue-800"
                    >
                      <Edit className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="p-1 text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAddModal && (
        <AddProductModal
          product={editingProduct}
          onClose={() => {
            setShowAddModal(false);
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
};

export default ProductList;
