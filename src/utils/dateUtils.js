// src/utils/dateUtils.js
import {
  startOfDay,
  endOfDay,
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
} from "date-fns";

export const getDateRange = (range) => {
  const today = new Date();

  switch (range) {
    case "daily":
      return {
        start: startOfDay(today),
        end: endOfDay(today),
      };
    case "weekly":
      return {
        start: startOfWeek(today, { weekStartsOn: 1 }),
        end: endOfWeek(today, { weekStartsOn: 1 }),
      };
    case "monthly":
      return {
        start: startOfMonth(today),
        end: endOfMonth(today),
      };
    default:
      return {
        start: startOfDay(today),
        end: endOfDay(today),
      };
  }
};

export const filterByDateRange = (data, startDate, endDate) => {
  return data.filter((item) => {
    const itemDate = new Date(item.date);
    return itemDate >= startDate && itemDate <= endDate;
  });
};
