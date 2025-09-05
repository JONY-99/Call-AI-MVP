// frontend/src/App.jsx
import React, { useContext } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthContext } from "./context/AuthContext";

export default function AppRoutes() {
  const { user, signOut } = useContext(AuthContext);

  return (
    <div className="min-h-screen">
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
          <h1 className="text-xl font-bold">AI Call Agent</h1>
          <div className="flex items-center gap-2">
            <Link to="/" className="btn">Dashboard</Link>
            <Link to="/leads" className="btn">Leads</Link>
            {user ? <button className="btn" onClick={signOut}>Logout</button> : <Link to="/login" className="btn">Login</Link>}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          } />
          <Route path="/leads" element={
            <ProtectedRoute><Leads /></ProtectedRoute>
          } />
        </Routes>
      </main>
    </div>
  );
}
