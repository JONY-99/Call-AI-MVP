// frontend/src/components/LeadsTable.jsx
import React from "react";

export default function LeadsTable({ leads = [], onCall }) {
  if (!leads.length) return <div>Leads mavjud emas</div>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left border-b">
            <th className="py-2">Phone</th>
            <th className="py-2">Status</th>
            <th className="py-2">Attempts</th>
            <th className="py-2">Updated</th>
            <th className="py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((l) => (
            <tr key={l._id} className="border-b">
              <td className="py-1">{l.phone}</td>
              <td className="py-1">{l.status}</td>
              <td className="py-1">{l.attempts ?? 0}</td>
              <td className="py-1">{new Date(l.updatedAt).toLocaleString()}</td>
              <td className="py-1">
                <button className="btn" onClick={() => onCall && onCall(l._id)}>Call</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
