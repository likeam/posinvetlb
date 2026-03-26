// src/components/Suppliers/SupplierList.jsx
import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import AddSupplierModal from "./AddSupplierModal";
import SupplierLedger from "./SupplierLedger";
import { Search, Plus, Eye, Edit, Trash2, Wallet } from "lucide-react";
import { formatCurrency } from "../../utils/formatters";

const SupplierList = () => {
  const { suppliers, deleteData } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [showLedger, setShowLedger] = useState(false);

  const filteredSuppliers = suppliers.filter(
    (supplier) =>
      supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.phone?.includes(searchTerm),
  );

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this supplier?")) {
      await deleteData("suppliers", id);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold font-urdu">سپلائرز کی فہرست</h1>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-600"
        >
          <Plus className="w-5 h-5" />
          Add Supplier
        </button>
      </div>

      <div className="mb-4 relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search suppliers by name or phone..."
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
                Name
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Phone
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold">
                Email
              </th>
              <th className="px-4 py-3 text-right text-sm font-semibold">
                Balance
              </th>
              <th className="px-4 py-3 text-center text-sm font-semibold">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {filteredSuppliers.map((supplier) => (
              <tr key={supplier.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <div className="font-medium font-urdu">{supplier.name}</div>
                  {supplier.address && (
                    <div className="text-xs text-gray-500">
                      {supplier.address}
                    </div>
                  )}
                </td>
                <td className="px-4 py-3">{supplier.phone || "-"}</td>
                <td className="px-4 py-3">{supplier.email || "-"}</td>
                <td
                  className={`px-4 py-3 text-right font-semibold ${
                    (supplier.balance || 0) > 0
                      ? "text-red-600"
                      : "text-green-600"
                  }`}
                >
                  {formatCurrency(supplier.balance || 0)}
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => {
                        setSelectedSupplier(supplier);
                        setShowLedger(true);
                      }}
                      className="p-1 text-purple-600 hover:text-purple-800"
                      title="View Ledger"
                    >
                      <Wallet className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => {
                        setSelectedSupplier(supplier);
                        setShowAddModal(true);
                      }}
                      className="p-1 text-blue-600 hover:text-blue-800"
                      title="Edit"
                    >
                      <Edit className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(supplier.id)}
                      className="p-1 text-red-600 hover:text-red-800"
                      title="Delete"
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
        <AddSupplierModal
          supplier={selectedSupplier}
          onClose={() => {
            setShowAddModal(false);
            setSelectedSupplier(null);
          }}
        />
      )}

      {showLedger && selectedSupplier && (
        <SupplierLedger
          supplier={selectedSupplier}
          onClose={() => {
            setShowLedger(false);
            setSelectedSupplier(null);
          }}
        />
      )}
    </div>
  );
};

export default SupplierList;
