"use client";

import { useEffect, useMemo, useState } from "react";
import { Document } from "@/types/document";
import { fetchCategories, Category } from "@/lib/categoryService";
import { updateDocumentMetadata } from "@/lib/documentService";

type Props = {
  doc: Document;
  onClose: () => void;
  onSaved: () => void;
};

export default function EditDocumentModal({ doc, onClose, onSaved }: Props) {
  const [title, setTitle] = useState(doc.title);
  const [categoryId, setCategoryId] = useState<number | null>(
    doc.Category?.[0]?.id ?? null
  );

  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCats, setLoadingCats] = useState(true);
  const [saving, setSaving] = useState(false);

  /* =========================
     VALIDACIÓN
  ========================= */
  const canSave = useMemo(() => {
    return title.trim().length > 0 && categoryId !== null;
  }, [title, categoryId]);

  /* =========================
     LOAD CATEGORIES
  ========================= */
  useEffect(() => {
    const loadCategories = async () => {
      try {
        setLoadingCats(true);
        const data = await fetchCategories();
        setCategories(data);

        // si el documento no tiene categoría válida, asigna la primera activa
        if (data.length > 0 && !data.some((c) => c.id === categoryId)) {
          setCategoryId(data[0].id);
        }
      } catch (error) {
        console.error(error);
        alert("No se pudieron cargar las categorías");
      } finally {
        setLoadingCats(false);
      }
    };

    loadCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* =========================
     SAVE
  ========================= */
  const handleSave = async () => {
    if (!canSave || categoryId === null) return;

    try {
      setSaving(true);

      await updateDocumentMetadata(doc.id, {
        title: title.trim(),
        categoryId,
      });

      onSaved();
      onClose();
    } catch (error) {
      console.error(error);
      alert("No se pudo actualizar la metadata (verifica permisos).");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={overlay}>
      <div style={modal}>
        {/* HEADER */}
        <div style={header}>
          <h3 style={{ margin: 0 }}>Editar documento</h3>
          <button onClick={onClose} style={closeBtn}>✕</button>
        </div>

        {/* TITLE */}
        <div style={section}>
          <label style={label}>Título</label>
          <input
            style={input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título del documento"
          />
        </div>

        {/* CATEGORY */}
        <div style={section}>
          <label style={label}>Categoría</label>

          {loadingCats ? (
            <p>Cargando categorías…</p>
          ) : (
            <select
              style={input}
              value={categoryId ?? ""}
              onChange={(e) => setCategoryId(Number(e.target.value))}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* ACTIONS */}
        <div style={footer}>
          <button onClick={onClose}>Cancelar</button>
          <button
            onClick={handleSave}
            disabled={!canSave || saving || loadingCats}
            style={primaryBtn}
          >
            {saving ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================
   STYLES
========================= */
const overlay: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const modal: React.CSSProperties = {
  background: "#fff",
  width: 520,
  maxWidth: "95vw",
  borderRadius: 10,
  padding: 16,
};

const header: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const section: React.CSSProperties = {
  marginTop: 14,
};

const footer: React.CSSProperties = {
  marginTop: 20,
  display: "flex",
  gap: 8,
  justifyContent: "flex-end",
};

const closeBtn: React.CSSProperties = {
  cursor: "pointer",
  fontSize: 16,
};

const label: React.CSSProperties = {
  display: "block",
  marginBottom: 6,
  fontSize: 14,
  fontWeight: 500,
};

const input: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #ddd",
};

const primaryBtn: React.CSSProperties = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "8px 14px",
  borderRadius: 6,
  cursor: "pointer",
};
