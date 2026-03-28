// src/components/POS/Cart.jsx
import React from "react";
import { Trash2, Minus, Plus, User, ShoppingCart } from "lucide-react";
import { formatCurrency } from "../../utils/formatters";

const Cart = ({
  cart,
  clients,
  selectedClient,
  onSelectClient,
  onUpdateQuantity,
  onRemoveItem,
  total,
  onCheckout,
}) => {
  return (
    <>
      <div className="p-4 border-b">
        <h2 className="text-xl font-bold font-urdu mb-3">خریداری کی ٹوکری</h2>

        <div className="mb-3">
          <label className="block text-sm font-medium mb-2">
            Select Client (Optional)
          </label>
          <select
            value={selectedClient?.id || ""}
            onChange={(e) => {
              const client = clients.find(
                (c) => c.id === parseInt(e.target.value),
              );
              onSelectClient(client);
            }}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Walk-in Customer</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name} - Balance: {formatCurrency(client.balance || 0)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {cart.length === 0 ? (
          <div className="text-center text-gray-500 mt-10">
            <ShoppingCart className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>Cart is empty</p>
          </div>
        ) : (
          <div className="space-y-3">
            {cart.map((item) => (
              <div key={item.productId} className="border rounded-lg p-3">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold font-urdu">{item.name}</h3>
                  <button
                    onClick={() => onRemoveItem(item.productId)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">
                    {formatCurrency(item.price)} each
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.productId, item.quantity - 1)
                      }
                      className="p-1 rounded bg-gray-100 hover:bg-gray-200"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.productId, item.quantity + 1)
                      }
                      className="p-1 rounded bg-gray-100 hover:bg-gray-200"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-2 text-right font-bold">
                  {formatCurrency(item.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border-t p-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-bold">Total:</span>
          <span className="text-2xl font-bold text-green-600">
            {formatCurrency(total)}
          </span>
        </div>

        <button
          onClick={onCheckout}
          disabled={cart.length === 0}
          className={`w-full py-3 rounded-lg font-semibold ${
            cart.length > 0
              ? "bg-green-500 text-white hover:bg-green-600"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Proceed to Checkout
        </button>
      </div>
    </>
  );
};

export default Cart;
