import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { transactions } from "../services/transactions";

export default function Transactions() {
  const role = localStorage.getItem("role");

  return (
    <div className="flex min-h-screen bg-light">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header userName={role === "admin" ? "Admin" : "User"} />

        <div className="p-6 bg-white m-6 rounded shadow">
          <h2 className="text-xl font-bold mb-4">All Transactions</h2>

          {transactions.map((t) => (
            <div key={t.id} className="flex justify-between p-3 border-b">
              <div>
                <p className="font-semibold">{t.description}</p>
                <p className="text-sm text-gray-500">{t.date}</p>
              </div>
              <span
                className={
                  t.type === "CREDIT"
                    ? "text-green-600 font-semibold"
                    : "text-red-600 font-semibold"
                }
              >
                {t.type === "CREDIT" ? `+$${t.amount}` : `-$${t.amount}`}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}