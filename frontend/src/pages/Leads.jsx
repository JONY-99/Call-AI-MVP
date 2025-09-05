// frontend/src/pages/Leads.jsx
import React, { useEffect, useState } from "react";
import { fetchLeads, importLeads, callLead } from "../services/leadService";
import FileUpload from "../components/FileUpload";
import LeadsTable from "../components/LeadsTable";

export default function Leads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchLeads();
      setLeads(data);
    } catch (e) {}
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const onUploaded = () => load();

  const onCall = async (leadId) => {
    try {
      await callLead(leadId);
      load();
      alert("Call started (serverga bog‘liq)");
    } catch (e) {
      alert("Call start xatosi: " + (e?.response?.data?.message || e.message));
    }
  };

  return (
    <div className="space-y-4">
      <div className="card">
        <h3 className="font-semibold mb-3">CSV yuklash</h3>
        <FileUpload uploadFn={importLeads} onUploaded={onUploaded} />
      </div>

      <div className="card">
        <h3 className="font-semibold mb-3">Leads</h3>
        {loading ? <div>Loading...</div> : <LeadsTable leads={leads} onCall={onCall} />}
      </div>
    </div>
  );
}
