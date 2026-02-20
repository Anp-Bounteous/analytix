import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email === "admin@analytix.com" && password === "123456") {
      localStorage.setItem("role", "admin");
      navigate("/admin");
      return;
    }

    const userMatch = {
      "user1@analytix.com": "user1",
      "user2@analytix.com": "user2",
      "user3@analytix.com": "user3",
      "user4@analytix.com": "user4",
      "user5@analytix.com": "user5",
    };

    const userId = userMatch[email as keyof typeof userMatch];

    if (userId && password === "78910") {
      localStorage.setItem("role", "user");
      localStorage.setItem("userId", userId);
      navigate("/home");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-white">
      <div className="p-8 rounded shadow-md w-96 flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-center">ANalytix</h1>
        <input type="email" placeholder="Email" className="border p-2 rounded"
          value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" className="border p-2 rounded"
          value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="bg-violet-600 text-white p-2 rounded" onClick={handleLogin}>
          Submit
        </button>
      </div>
    </div>
  );
}