// src/components/Inventory/CategoryManager.jsx
import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import SubCategoryManager from "./SubCategoryManager";
import { Plus, Edit, Trash2, ChevronDown, ChevronUp } from "lucide-react";

const CategoryManager = () => {
  const { categories, subcategories, addCategory } = useApp();
  const [newCategoryName, setNewCategoryName] = useState("");
  const [editingCategory, setEditingCategory] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [showSubCategoryManager, setShowSubCategoryManager] = useState(false);

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (newCategoryName.trim()) {
      await addCategory({ name: newCategoryName.trim() });
      setNewCategoryName("");
    }
  };

  const getSubCategoriesForCategory = (categoryId) => {
    return subcategories.filter((sub) => sub.categoryId === categoryId);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold font-urdu">کیٹیگریز مینجمنٹ</h1>
        <button
          onClick={() => setShowSubCategoryManager(true)}
          className="bg-green-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-600"
        >
          <Plus className="w-5 h-5" />
          Manage Subcategories
        </button>
      </div>

      <form onSubmit={handleAddCategory} className="mb-6 flex gap-3">
        <input
          type="text"
          value={newCategoryName}
          onChange={(e) => setNewCategoryName(e.target.value)}
          placeholder="Enter category name..."
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
        >
          Add Category
        </button>
      </form>

      <div className="space-y-3">
        {categories.map((category) => (
          <div key={category.id} className="border rounded-lg overflow-hidden">
            <div className="flex items-center justify-between p-4 bg-gray-50">
              <div className="flex items-center gap-3 flex-1">
                <button
                  onClick={() =>
                    setExpandedCategory(
                      expandedCategory === category.id ? null : category.id,
                    )
                  }
                  className="text-gray-500"
                >
                  {expandedCategory === category.id ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </button>
                {editingCategory?.id === category.id ? (
                  <input
                    type="text"
                    value={editingCategory.name}
                    onChange={(e) =>
                      setEditingCategory({
                        ...editingCategory,
                        name: e.target.value,
                      })
                    }
                    className="flex-1 px-3 py-1 border rounded"
                    autoFocus
                  />
                ) : (
                  <span className="text-lg font-semibold font-urdu">
                    {category.name}
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                {editingCategory?.id === category.id ? (
                  <>
                    <button
                      onClick={async () => {
                        // Update category logic
                        setEditingCategory(null);
                      }}
                      className="text-green-600 hover:text-green-800"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingCategory(null)}
                      className="text-gray-600 hover:text-gray-800"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => setEditingCategory(category)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      <Edit className="w-5 h-5" />
                    </button>
                    <button className="text-red-600 hover:text-red-800">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>
            </div>

            {expandedCategory === category.id && (
              <div className="p-4 bg-white">
                <h4 className="font-semibold mb-3">Subcategories:</h4>
                {getSubCategoriesForCategory(category.id).length === 0 ? (
                  <p className="text-gray-500 text-sm">
                    No subcategories found
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {getSubCategoriesForCategory(category.id).map((sub) => (
                      <li
                        key={sub.id}
                        className="flex justify-between items-center p-2 bg-gray-50 rounded"
                      >
                        <span className="font-urdu">{sub.name}</span>
                        <button className="text-red-600 hover:text-red-800">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {showSubCategoryManager && (
        <SubCategoryManager onClose={() => setShowSubCategoryManager(false)} />
      )}
    </div>
  );
};

export default CategoryManager;
