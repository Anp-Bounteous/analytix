import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ChartBar from "../components/ChartBar";
import ChartPie from "../components/ChartPie";
import { transactions } from "../services/transactions";

export default function UserDashboard() {
  return (
    <div className="flex min-h-screen bg-light">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header userName="User" />
        <div className="p-6 space-y-6">

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-4 rounded shadow">
              <h2 className="font-bold mb-4">Monthly Finance</h2>
              <ChartBar />
            </div>

            <div className="bg-white p-4 rounded shadow">
              <h2 className="font-bold mb-4">Spending Breakdown</h2>
              <ChartPie />
            </div>
          </div>

          <div className="bg-white p-4 rounded shadow">
            <h2 className="font-bold mb-4">Recent Transactions</h2>
            {transactions.map((t) => (
              <div key={t.id} className="flex justify-between p-2 border-b">
                <span>{t.description}</span>
                <span className={t.type === "CREDIT" ? "text-green-600" : "text-red-600"}>
                  {t.type === "CREDIT" ? `+$${t.amount}` : `-$${t.amount}`}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}