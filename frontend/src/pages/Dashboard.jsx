// frontend/src/pages/Dashboard.jsx
import React from "react";
import Leads from "./Leads";
import LogFeed from "../components/LogFeed";
import { startCampaign } from "../services/leadService";

export default function Dashboard() {
  const handleStart = async () => {
    try {
      await startCampaign();
      alert("Campaign started (serverga bog‘liq)");
    } catch (e) {
      alert("Start xatosi: " + (e?.response?.data?.message || e.message));
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold mb-3">Leads import</h3>
          <Leads />
        </div>
        <div className="card">
          <h3 className="font-semibold mb-3">Actions</h3>
          <button className="btn btn-primary" onClick={handleStart}>Start Campaign</button>
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold mb-3">Live Logs</h3>
        <LogFeed />
      </div>
    </div>
  );
}
