import React, { useState } from "react";

export default function FileUpload({ onUploaded, uploadFn }) {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

  const upload = async () => {
    if (!file) return setStatus("Fayl tanlanmadi");
    setStatus("Yuklanmoqda...");
    try {
      const res = await uploadFn(file);
      setStatus(`Yuklandi: ${(res.count ?? res.inserted ?? res.insertedCount) || "ok"}`);
      onUploaded && onUploaded();
    } catch (e) {
      setStatus(e?.response?.data?.message || e?.message || "Xato");
    }
  };

  return (
    <div className="flex items-center gap-2">
      <input type="file" accept=".csv" onChange={(e) => setFile(e.target.files[0])} />
      <button className="btn" onClick={upload}>Upload</button>
      <div className="text-sm">{status}</div>
    </div>
  );
}
