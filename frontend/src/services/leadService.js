// frontend/src/services/leadService.js
import api from "./api";

export async function fetchLeads() {
  const res = await api.get("/api/leads");
  return res.data;
}

export async function addLead(phone) {
  const res = await api.post("/api/leads", { phone });
  return res.data;
}

export async function importLeads(file) {
  const form = new FormData();
  form.append("file", file);
  const res = await api.post("/api/leads/import", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

// Manual call single lead (if backend supports POST /api/calls with {leadId})
export async function callLead(leadId) {
  const res = await api.post("/api/calls", { leadId });
  return res.data;
}

// Start campaign (if backend has /api/calls/start)
export async function startCampaign() {
  try {
    const res = await api.post("/api/calls/start");
    return res.data;
  } catch (e) {
    // fallback: some backends may not have /start
    throw e;
  }
}

export async function fetchCallLogs() {
  const res = await api.get("/api/calls/logs");
  return res.data;
}
