import type { Transaction } from "../types.d";

export const transactions: Transaction[] = [
  { id: "1", date: "2026-01-01", amount: 5000, description: "Salary", type: "CREDIT" },
  { id: "2", date: "2026-01-02", amount: 200, description: "Groceries", type: "DEBIT" },
  { id: "3", date: "2026-01-03", amount: 150, description: "Utilities", type: "DEBIT" },
  { id: "4", date: "2026-01-04", amount: 1200, description: "Freelance", type: "CREDIT" },
  { id: "5", date: "2026-01-05", amount: 400, description: "Shopping", type: "DEBIT" },
  { id: "6", date: "2026-01-06", amount: 600, description: "Rent", type: "DEBIT" },
  { id: "7", date: "2026-01-07", amount: 2000, description: "Bonus", type: "CREDIT" },
  { id: "8", date: "2026-01-08", amount: 100, description: "Transport", type: "DEBIT" },
  { id: "9", date: "2026-01-09", amount: 300, description: "Dining Out", type: "DEBIT" },
  { id: "10", date: "2026-01-10", amount: 800, description: "Investment", type: "CREDIT" },
];