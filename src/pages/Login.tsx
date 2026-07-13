import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function login() {
    if (username === "admin" && password === "admin123") {
      localStorage.setItem("role", "admin");
      navigate("/dashboard");
      return;
    }

    if (username === "doctor" && password === "doctor123") {
      localStorage.setItem("role", "doctor");
      navigate("/dashboard");
      return;
    }

    if (username === "volunteer" && password === "vol123") {
      localStorage.setItem("role", "volunteer");
      navigate("/dashboard");
      return;
    }

    alert("Invalid Username or Password");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-100">

      <div className="bg-white rounded-2xl shadow-xl p-10 w-[420px]">

        <h1 className="text-3xl font-bold text-center">
          AbhayaCare ERP
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Login
        </p>

        <input
          placeholder="Username"
          className="border rounded-lg p-3 w-full mb-4"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border rounded-lg p-3 w-full mb-6"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl"
        >
          Login
        </button>

        <div className="mt-8 text-sm text-gray-500">

          <p><b>Admin</b> : admin / admin123</p>

          <p><b>Doctor</b> : doctor / doctor123</p>

          <p><b>Volunteer</b> : volunteer / vol123</p>

        </div>

      </div>

    </div>
  );
}