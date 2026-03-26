// src/context/AppContext.jsx
import React, { createContext, useState, useEffect, useContext } from "react";
import {
  initDB,
  getData,
  addData,
  updateData,
  deleteData,
} from "../utils/database";
import toast from "react-hot-toast";

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [clients, setClients] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [sales, setSales] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      await initDB();
      const [
        productsData,
        categoriesData,
        subcategoriesData,
        clientsData,
        suppliersData,
        salesData,
        purchasesData,
      ] = await Promise.all([
        getData("products"),
        getData("categories"),
        getData("subcategories"),
        getData("clients"),
        getData("suppliers"),
        getData("sales"),
        getData("purchases"),
      ]);

      setProducts(productsData);
      setCategories(categoriesData);
      setSubcategories(subcategoriesData);
      setClients(clientsData);
      setSuppliers(suppliersData);
      setSales(salesData);
      setPurchases(purchasesData);
    } catch (error) {
      toast.error("Error loading data");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const addProduct = async (product) => {
    try {
      const id = await addData("products", product);
      const newProduct = { ...product, id };
      setProducts([...products, newProduct]);
      toast.success("Product added successfully");
      return newProduct;
    } catch (error) {
      toast.error("Error adding product");
      throw error;
    }
  };

  const updateProduct = async (product) => {
    try {
      await updateData("products", product);
      setProducts(products.map((p) => (p.id === product.id ? product : p)));
      toast.success("Product updated successfully");
    } catch (error) {
      toast.error("Error updating product");
      throw error;
    }
  };

  const deleteProduct = async (id) => {
    try {
      await deleteData("products", id);
      setProducts(products.filter((p) => p.id !== id));
      toast.success("Product deleted successfully");
    } catch (error) {
      toast.error("Error deleting product");
      throw error;
    }
  };

  const addCategory = async (category) => {
    try {
      const id = await addData("categories", category);
      const newCategory = { ...category, id };
      setCategories([...categories, newCategory]);
      toast.success("Category added successfully");
      return newCategory;
    } catch (error) {
      toast.error("Error adding category");
      throw error;
    }
  };

  const addSubCategory = async (subcategory) => {
    try {
      const id = await addData("subcategories", subcategory);
      const newSubCategory = { ...subcategory, id };
      setSubcategories([...subcategories, newSubCategory]);
      toast.success("Subcategory added successfully");
      return newSubCategory;
    } catch (error) {
      toast.error("Error adding subcategory");
      throw error;
    }
  };

  const addClient = async (client) => {
    try {
      const id = await addData("clients", client);
      const newClient = { ...client, id, balance: 0 };
      setClients([...clients, newClient]);
      toast.success("Client added successfully");
      return newClient;
    } catch (error) {
      toast.error("Error adding client");
      throw error;
    }
  };

  const addSupplier = async (supplier) => {
    try {
      const id = await addData("suppliers", supplier);
      const newSupplier = { ...supplier, id, balance: 0 };
      setSuppliers([...suppliers, newSupplier]);
      toast.success("Supplier added successfully");
      return newSupplier;
    } catch (error) {
      toast.error("Error adding supplier");
      throw error;
    }
  };

  const addSale = async (sale) => {
    try {
      const id = await addData("sales", sale);
      const newSale = { ...sale, id };
      setSales([...sales, newSale]);

      // Update product stock
      for (const item of sale.items) {
        const product = products.find((p) => p.id === item.productId);
        if (product) {
          const updatedProduct = {
            ...product,
            stock: product.stock - item.quantity,
          };
          await updateProduct(updatedProduct);
        }
      }

      toast.success("Sale completed successfully");
      return newSale;
    } catch (error) {
      toast.error("Error adding sale");
      throw error;
    }
  };

  const addPurchase = async (purchase) => {
    try {
      const id = await addData("purchases", purchase);
      const newPurchase = { ...purchase, id };
      setPurchases([...purchases, newPurchase]);

      // Update product stock
      for (const item of purchase.items) {
        const product = products.find((p) => p.id === item.productId);
        if (product) {
          const updatedProduct = {
            ...product,
            stock: product.stock + item.quantity,
          };
          await updateProduct(updatedProduct);
        } else {
          // Add new product if doesn't exist
          await addProduct(item.product);
        }
      }

      toast.success("Purchase completed successfully");
      return newPurchase;
    } catch (error) {
      toast.error("Error adding purchase");
      throw error;
    }
  };

  const updateClientBalance = async (clientId, amount, type) => {
    const client = clients.find((c) => c.id === clientId);
    if (client) {
      const updatedClient = {
        ...client,
        balance:
          type === "credit" ? client.balance + amount : client.balance - amount,
      };
      await updateData("clients", updatedClient);
      setClients(clients.map((c) => (c.id === clientId ? updatedClient : c)));
    }
  };

  const value = {
    products,
    categories,
    subcategories,
    clients,
    suppliers,
    sales,
    purchases,
    loading,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    addSubCategory,
    addClient,
    addSupplier,
    addSale,
    addPurchase,
    updateClientBalance,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
