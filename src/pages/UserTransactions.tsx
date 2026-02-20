import { transactions } from "../services/transactions";

export default function UserTransactions() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Transactions</h1>
      <div className="overflow-y-auto max-h-[70vh] border rounded">
        {transactions.map((t) => (
          <div key={t.id} className="flex justify-between p-2 border-b border-gray-200">
            <div>
              <p className="font-medium">{t.description}</p>
              <p className="text-sm text-gray-500">{t.date}</p>
            </div>
            <div className={t.type === "CREDIT" ? "text-green-600" : "text-red-600"}>
              {t.type === "CREDIT" ? `+$${t.amount}` : `-$${t.amount}`}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}