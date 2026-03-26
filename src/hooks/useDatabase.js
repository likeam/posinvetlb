// src/hooks/useDatabase.js
import { useState, useEffect } from "react";
import {
  initDB,
  getData,
  addData,
  updateData,
  deleteData,
} from "../utils/database";

export const useDatabase = (storeName) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, [storeName]);

  const loadData = async () => {
    try {
      setLoading(true);
      await initDB();
      const result = await getData(storeName);
      setData(result);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const add = async (item) => {
    try {
      const id = await addData(storeName, item);
      const newItem = { ...item, id };
      setData([...data, newItem]);
      return newItem;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const update = async (item) => {
    try {
      await updateData(storeName, item);
      setData(data.map((d) => (d.id === item.id ? item : d)));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const remove = async (id) => {
    try {
      await deleteData(storeName, id);
      setData(data.filter((d) => d.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return { data, loading, error, add, update, remove, refresh: loadData };
};
