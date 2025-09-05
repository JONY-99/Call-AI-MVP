// frontend/src/components/LogFeed.jsx
import React, { useEffect, useState } from "react";
import socket from "../services/socket";
import api from "../services/api";

export default function LogFeed() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const handler = (msg) => {
      setLogs((prev) => [msg, ...prev].slice(0, 200));
    };
    socket.on("log", handler);
    return () => socket.off("log", handler);
  }, []);

  // initial fetch of call logs (optional)
  useEffect(() => {
    (async () => {
      try {
        const r = await api.get("/api/calls/logs");
        setLogs((r.data || []).map(l => ({ level: "init", message: `${l.lead?.phone ?? ""} - ${l.status}`, time: l.createdAt || new Date().toISOString() })));
      } catch (e) {}
    })();
  }, []);

  return (
    <div className="h-64 overflow-auto border rounded-xl p-3 bg-gray-50">
      {logs.map((l, i) => (
        <div key={i} className="text-xs mb-1">
          [{new Date(l.time || l.createdAt || Date.now()).toLocaleTimeString()}] { (l.level || "").toUpperCase() } — {l.message}
        </div>
      ))}
    </div>
  );
}
