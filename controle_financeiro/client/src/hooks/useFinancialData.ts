import { useState, useEffect, useCallback } from "react";

export interface Transaction {
  id: string;
  date: string;
  category: string;
  description: string;
  amount: number;
  type: "income" | "expense";
}

export interface FinancialData {
  transactions: Transaction[];
  heltonIncome: number;
}

const STORAGE_KEY = "financial_data";

const getInitialData = (): FinancialData => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  return {
    transactions: [],
    heltonIncome: 0,
  };
};

export function useFinancialData() {
  const [data, setData] = useState<FinancialData>(getInitialData);

  // Salvar dados no localStorage sempre que mudar
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const addTransaction = useCallback(
    (transaction: Omit<Transaction, "id">) => {
      const newTransaction: Transaction = {
        ...transaction,
        id: Date.now().toString(),
      };
      setData((prev) => ({
        ...prev,
        transactions: [newTransaction, ...prev.transactions],
      }));
      return newTransaction;
    },
    []
  );

  const removeTransaction = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      transactions: prev.transactions.filter((t) => t.id !== id),
    }));
  }, []);

  const updateHeltonIncome = useCallback((amount: number) => {
    setData((prev) => ({
      ...prev,
      heltonIncome: amount,
    }));
  }, []);

  const getTransactionsByType = useCallback(
    (type: "income" | "expense") => {
      return data.transactions.filter((t) => t.type === type);
    },
    [data.transactions]
  );

  const getTotalByType = useCallback(
    (type: "income" | "expense") => {
      return data.transactions
        .filter((t) => t.type === type)
        .reduce((sum, t) => sum + t.amount, 0);
    },
    [data.transactions]
  );

  const getTransactionsByMonth = useCallback(
    (year: number, month: number) => {
      return data.transactions.filter((t) => {
        const date = new Date(t.date);
        return date.getFullYear() === year && date.getMonth() === month;
      });
    },
    [data.transactions]
  );

  const clearAllData = useCallback(() => {
    setData({
      transactions: [],
      heltonIncome: 0,
    });
  }, []);

  return {
    data,
    addTransaction,
    removeTransaction,
    updateHeltonIncome,
    getTransactionsByType,
    getTotalByType,
    getTransactionsByMonth,
    clearAllData,
  };
}

