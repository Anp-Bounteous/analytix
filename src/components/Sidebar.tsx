import { Link } from "react-router-dom";

export default function Sidebar() {
  const role = localStorage.getItem("role");

  return (
    <div className="w-60 bg-violet-700 text-white p-6 space-y-6">
      <h2 className="text-2xl font-bold">ANalytix</h2>

      <nav className="flex flex-col space-y-4">
        {role === "admin" ? (
          <Link to="/admin" className="hover:text-gray-300">
            Dashboard
          </Link>
        ) : (
          <Link to="/home" className="hover:text-gray-300">
            Dashboard
          </Link>
        )}

        <Link to="/transactions" className="hover:text-gray-300">
          Transactions
        </Link>
      </nav>
    </div>
  );
}