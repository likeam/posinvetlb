// src/utils/database.js
import { openDB } from "idb";

const DB_NAME = "GroceryPOSDB";
const DB_VERSION = 1;

export const initDB = async () => {
  const db = await openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // Categories store
      if (!db.objectStoreNames.contains("categories")) {
        const categoryStore = db.createObjectStore("categories", {
          keyPath: "id",
          autoIncrement: true,
        });
        categoryStore.createIndex("name", "name");
      }

      // SubCategories store
      if (!db.objectStoreNames.contains("subcategories")) {
        const subCategoryStore = db.createObjectStore("subcategories", {
          keyPath: "id",
          autoIncrement: true,
        });
        subCategoryStore.createIndex("categoryId", "categoryId");
        subCategoryStore.createIndex("name", "name");
      }

      // Products store
      if (!db.objectStoreNames.contains("products")) {
        const productStore = db.createObjectStore("products", {
          keyPath: "id",
          autoIncrement: true,
        });
        productStore.createIndex("categoryId", "categoryId");
        productStore.createIndex("subCategoryId", "subCategoryId");
        productStore.createIndex("name", "name");
        productStore.createIndex("barcode", "barcode");
      }

      // Clients store
      if (!db.objectStoreNames.contains("clients")) {
        const clientStore = db.createObjectStore("clients", {
          keyPath: "id",
          autoIncrement: true,
        });
        clientStore.createIndex("phone", "phone");
        clientStore.createIndex("name", "name");
      }

      // Suppliers store
      if (!db.objectStoreNames.contains("suppliers")) {
        const supplierStore = db.createObjectStore("suppliers", {
          keyPath: "id",
          autoIncrement: true,
        });
        supplierStore.createIndex("phone", "phone");
        supplierStore.createIndex("name", "name");
      }

      // Sales store
      if (!db.objectStoreNames.contains("sales")) {
        const saleStore = db.createObjectStore("sales", {
          keyPath: "id",
          autoIncrement: true,
        });
        saleStore.createIndex("date", "date");
        saleStore.createIndex("clientId", "clientId");
        saleStore.createIndex("invoiceNo", "invoiceNo");
      }

      // Purchases store
      if (!db.objectStoreNames.contains("purchases")) {
        const purchaseStore = db.createObjectStore("purchases", {
          keyPath: "id",
          autoIncrement: true,
        });
        purchaseStore.createIndex("date", "date");
        purchaseStore.createIndex("supplierId", "supplierId");
        purchaseStore.createIndex("invoiceNo", "invoiceNo");
      }

      // Client Ledger store
      if (!db.objectStoreNames.contains("clientLedger")) {
        const ledgerStore = db.createObjectStore("clientLedger", {
          keyPath: "id",
          autoIncrement: true,
        });
        ledgerStore.createIndex("clientId", "clientId");
        ledgerStore.createIndex("date", "date");
      }

      // Supplier Ledger store
      if (!db.objectStoreNames.contains("supplierLedger")) {
        const supplierLedgerStore = db.createObjectStore("supplierLedger", {
          keyPath: "id",
          autoIncrement: true,
        });
        supplierLedgerStore.createIndex("supplierId", "supplierId");
        supplierLedgerStore.createIndex("date", "date");
      }
    },
  });
  return db;
};

export const addData = async (storeName, data) => {
  const db = await initDB();
  return await db.add(storeName, data);
};

export const getData = async (storeName) => {
  const db = await initDB();
  return await db.getAll(storeName);
};

export const getDataByIndex = async (storeName, indexName, value) => {
  const db = await initDB();
  return await db.getAllFromIndex(storeName, indexName, value);
};

export const updateData = async (storeName, data) => {
  const db = await initDB();
  return await db.put(storeName, data);
};

export const deleteData = async (storeName, id) => {
  const db = await initDB();
  return await db.delete(storeName, id);
};

export const clearStore = async (storeName) => {
  const db = await initDB();
  return await db.clear(storeName);
};
