import { useNavigate } from "react-router-dom";

interface HeaderProps {
  userName: string;
}

export default function Header({ userName }: HeaderProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="flex justify-between items-center bg-white shadow p-4">
      <h1 className="text-xl font-bold">Welcome, {userName}</h1>

      <button
        onClick={handleLogout}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
      >
        Sign Out
      </button>
    </div>
  );
}