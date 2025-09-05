// frontend/src/pages/Login.jsx
import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const { signIn } = useContext(AuthContext);
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("admin123");
  const [err, setErr] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await signIn(email, password);
      nav("/");
    } catch (error) {
      setErr(error?.response?.data?.message || error.message || "Login xato");
    }
  };

  return (
    <div className="min-h-screen grid place-items-center">
      <form onSubmit={submit} className="card w-full max-w-sm space-y-4">
        <h2 className="text-lg font-semibold">Login</h2>
        <input className="input" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input className="input" type="password" placeholder="Parol" value={password} onChange={(e)=>setPassword(e.target.value)} />
        {err && <div className="text-red-600 text-sm">{err}</div>}
        <button className="btn btn-primary w-full" type="submit">Kirish</button>
      </form>
    </div>
  );
}
