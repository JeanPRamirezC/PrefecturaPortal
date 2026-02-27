"use client";

import { useEffect, useMemo, useState } from "react";
import { uploadDocument } from "@/lib/documents";
import { fetchCategories } from "@/lib/categoryService";
import { Category } from "@/types/category";

type Props = {
  onSuccess?: () => void;
};

export default function UploadDocumentForm({ onSuccess }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryId, setCategoryId] = useState<number | "">("");

  useEffect(() => {
    fetchCategories()
      .then((data) => setCategories(data))
      .catch(() => alert("No se pudieron cargar categorías"));
  }, []);

  const activeCategories = useMemo(
    () => categories.filter((c) => c.isActive),
    [categories]
  );

  // Si aún no hay selected, setea el primero activo automáticamente
  useEffect(() => {
    if (categoryId === "" && activeCategories.length > 0) {
      setCategoryId(activeCategories[0].id);
    }
  }, [activeCategories, categoryId]);

  const handleSubmit = async () => {
    if (!file || !title.trim() || categoryId === "") {
      alert("Completa todos los campos");
      return;
    }

    try {
      setLoading(true);
      await uploadDocument({
        file,
        title: title.trim(),
        categoryId: Number(categoryId),
      });

      setFile(null);
      setTitle("");
      onSuccess?.();
    } catch (err) {
      console.error("❌ Upload error:", err);
      alert("Error al subir documento");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <label style={label}>
        Título
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={input}
        />
      </label>

      <label style={label}>
        Categoría
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(Number(e.target.value))}
          style={input}
        >
          {activeCategories.length === 0 ? (
            <option value="">No hay categorías activas</option>
          ) : (
            activeCategories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))
          )}
        </select>
      </label>

      <label style={label}>
        Archivo
        <input
          type="file"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
      </label>

      <button onClick={handleSubmit} disabled={loading} style={button}>
        {loading ? "Subiendo…" : "Subir documento"}
      </button>
    </div>
  );
}

const label: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 6,
  color: "#111",
};

const input: React.CSSProperties = {
  padding: 10,
  borderRadius: 8,
  border: "1px solid #d1d5db",
  color: "#111",
  background: "#fff",
};

const button: React.CSSProperties = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "10px 14px",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: 600,
};
