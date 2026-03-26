// src/components/Inventory/SubCategoryManager.jsx
import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { X, Plus } from "lucide-react";

const SubCategoryManager = ({ onClose }) => {
  const { categories, subcategories, addSubCategory } = useApp();
  const [selectedCategory, setSelectedCategory] = useState("");
  const [newSubCategoryName, setNewSubCategoryName] = useState("");

  const handleAddSubCategory = async (e) => {
    e.preventDefault();
    if (selectedCategory && newSubCategoryName.trim()) {
      await addSubCategory({
        name: newSubCategoryName.trim(),
        categoryId: parseInt(selectedCategory),
      });
      setNewSubCategoryName("");
    }
  };

  const getSubCategoriesForCategory = () => {
    if (!selectedCategory) return [];
    return subcategories.filter(
      (sub) => sub.categoryId === parseInt(selectedCategory),
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold font-urdu">سب کیٹیگریز</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleAddSubCategory} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Select Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Choose a category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Subcategory Name
            </label>
            <input
              type="text"
              value={newSubCategoryName}
              onChange={(e) => setNewSubCategoryName(e.target.value)}
              placeholder="Enter subcategory name..."
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add Subcategory
          </button>
        </form>

        {selectedCategory && (
          <div className="mt-6">
            <h3 className="font-semibold mb-3">Existing Subcategories:</h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {getSubCategoriesForCategory().map((sub) => (
                <div
                  key={sub.id}
                  className="flex justify-between items-center p-2 bg-gray-50 rounded"
                >
                  <span className="font-urdu">{sub.name}</span>
                </div>
              ))}
              {getSubCategoriesForCategory().length === 0 && (
                <p className="text-gray-500 text-sm">
                  No subcategories added yet
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubCategoryManager;
