"use client";

import { useState } from "react";
import { uploadDocument } from "@/lib/documents";

export default function UploadDocumentForm() {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  // ⚠️ TEMPORAL (asegúrate que exista en la tabla Category)
  const categoryId = 1;

  const handleSubmit = async () => {
    if (!file || !title) {
      alert("Completa todos los campos");
      return;
    }

    // 🔍 LOG FRONTEND
    console.log("📤 FORM DATA:", {
      title,
      categoryId,
      fileName: file.name,
      fileType: file.type,
      fileSize: file.size,
    });

    try {
      setLoading(true);
      await uploadDocument({ file, title, categoryId });
      alert("Documento subido correctamente");

      setFile(null);
      setTitle("");
    } catch (err: unknown) {
      console.error("❌ Upload error:", err);
      alert(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginBottom: 24 }}>
      <h3>Subir documento</h3>

      <input
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        type="file"
        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
      />

      <br /><br />

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Subiendo..." : "Subir"}
      </button>
    </div>
  );
}
