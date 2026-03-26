// src/components/POS/PaymentModal.jsx
import React, { useState } from "react";
import { X, CreditCard, Smartphone, DollarSign } from "lucide-react";
import { formatCurrency } from "../../utils/formatters";

const PaymentModal = ({ total, onClose, onConfirm }) => {
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [paid, setPaid] = useState(total);
  const [discount, setDiscount] = useState(0);

  const finalTotal = total - discount;
  const balance = finalTotal - paid;

  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirm({
      method: paymentMethod,
      paid: parseFloat(paid),
      discount: parseFloat(discount),
      balance: balance,
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold font-urdu">ادائیگی</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              Total Amount
            </label>
            <div className="text-3xl font-bold text-green-600">
              {formatCurrency(total)}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Discount</label>
            <input
              type="number"
              value={discount}
              onChange={(e) =>
                setDiscount(Math.max(0, parseFloat(e.target.value)))
              }
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
              max={total}
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              Payment Method
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod("cash")}
                className={`p-3 rounded-lg flex flex-col items-center gap-1 ${
                  paymentMethod === "cash"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                <DollarSign className="w-5 h-5" />
                <span className="text-xs">Cash</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`p-3 rounded-lg flex flex-col items-center gap-1 ${
                  paymentMethod === "card"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                <CreditCard className="w-5 h-5" />
                <span className="text-xs">Card</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("mobile")}
                className={`p-3 rounded-lg flex flex-col items-center gap-1 ${
                  paymentMethod === "mobile"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                <Smartphone className="w-5 h-5" />
                <span className="text-xs">Mobile</span>
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              Amount Paid
            </label>
            <input
              type="number"
              value={paid}
              onChange={(e) => setPaid(Math.max(0, parseFloat(e.target.value)))}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              step="0.01"
              min="0"
            />
          </div>

          <div className="mb-6 p-4 bg-gray-100 rounded-lg">
            <div className="flex justify-between mb-2">
              <span>Subtotal:</span>
              <span>{formatCurrency(total)}</span>
            </div>
            <div className="flex justify-between mb-2 text-green-600">
              <span>Discount:</span>
              <span>-{formatCurrency(discount)}</span>
            </div>
            <div className="flex justify-between mb-2 font-bold">
              <span>Final Total:</span>
              <span>{formatCurrency(finalTotal)}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span>Paid:</span>
              <span>{formatCurrency(paid)}</span>
            </div>
            <div
              className={`flex justify-between font-bold ${balance > 0 ? "text-red-600" : "text-green-600"}`}
            >
              <span>Balance:</span>
              <span>
                {formatCurrency(Math.abs(balance))}{" "}
                {balance > 0 ? "(Due)" : "(Change)"}
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 border rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
            >
              Confirm Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PaymentModal;
