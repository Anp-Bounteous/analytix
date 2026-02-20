import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ChartPie from "../components/ChartPie";

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-light">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header userName="Admin" />
        <div className="p-6 bg-white m-6 rounded shadow">
          <h2 className="font-bold mb-4">Overall Expense Distribution</h2>
          <ChartPie />
        </div>
      </div>
    </div>
  );
}