// src/components/POS/POSSystem.jsx
import React, { useState, useEffect } from "react";
import ProductGrid from "./ProductGrid";
import Cart from "./Cart";
import PaymentModal from "./PaymentModal";
import { useApp } from "../../context/AppContext";
import { Search, X } from "lucide-react";

const POSSystem = () => {
  const { products, clients, addSale, updateClientBalance } = useApp();
  const [cart, setCart] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [...new Set(products.map((p) => p.categoryId))];

  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.productId === product.id);

    if (existingItem) {
      if (existingItem.quantity + 1 > product.stock) {
        alert("Stock limit exceeded!");
        return;
      }
      setCart(
        cart.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      if (product.stock < 1) {
        alert("Out of stock!");
        return;
      }
      setCart([
        ...cart,
        {
          productId: product.id,
          name: product.name,
          price: product.salePrice,
          quantity: 1,
          stock: product.stock,
        },
      ]);
    }
  };

  const updateQuantity = (productId, quantity) => {
    const product = products.find((p) => p.id === productId);
    if (quantity > product.stock) {
      alert("Stock limit exceeded!");
      return;
    }
    if (quantity === 0) {
      removeFromCart(productId);
    } else {
      setCart(
        cart.map((item) =>
          item.productId === productId ? { ...item, quantity } : item,
        ),
      );
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.productId !== productId));
  };

  const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const handlePayment = async (paymentData) => {
    const saleData = {
      date: new Date().toISOString(),
      clientId: selectedClient?.id || null,
      items: cart,
      subtotal: calculateTotal(),
      discount: paymentData.discount || 0,
      total: calculateTotal() - (paymentData.discount || 0),
      paid: paymentData.paid,
      balance:
        calculateTotal() - (paymentData.discount || 0) - paymentData.paid,
      paymentMethod: paymentData.method,
      invoiceNo: `INV-${Date.now()}`,
      status: paymentData.balance > 0 ? "pending" : "completed",
    };

    await addSale(saleData);

    if (selectedClient && saleData.balance > 0) {
      await updateClientBalance(selectedClient.id, saleData.balance, "credit");
    }

    setCart([]);
    setSelectedClient(null);
    setShowPaymentModal(false);
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.barcode?.includes(searchTerm);
    const matchesCategory =
      selectedCategory === "all" || product.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="h-full flex gap-6">
      {/* Left Side - Products */}
      <div className="flex-1 bg-white rounded-xl shadow-lg p-4 overflow-y-auto">
        <div className="mb-4 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="تلاش کریں... (Search by name or barcode)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-2 rounded-lg whitespace-nowrap ${
                selectedCategory === "all"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              تمام (All)
            </button>
            {categories.map((cat) => {
              const category = products.find(
                (p) => p.categoryId === cat,
              )?.categoryName;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg whitespace-nowrap ${
                    selectedCategory === cat
                      ? "bg-blue-500 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <ProductGrid products={filteredProducts} onAddToCart={addToCart} />
      </div>

      {/* Right Side - Cart */}
      <div className="w-96 bg-white rounded-xl shadow-lg flex flex-col">
        <Cart
          cart={cart}
          clients={clients}
          selectedClient={selectedClient}
          onSelectClient={setSelectedClient}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
          total={calculateTotal()}
          onCheckout={() => setShowPaymentModal(true)}
        />
      </div>

      {showPaymentModal && (
        <PaymentModal
          total={calculateTotal()}
          onClose={() => setShowPaymentModal(false)}
          onConfirm={handlePayment}
        />
      )}
    </div>
  );
};

export default POSSystem;
