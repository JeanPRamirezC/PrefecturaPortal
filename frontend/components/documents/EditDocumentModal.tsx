"use client";

import { useEffect, useMemo, useState } from "react";
import { Document } from "@/types/document";
import { fetchCategories, Category } from "@/lib/categoryService";
import { updateDocumentMetadata } from "@/lib/documentService";

type Props = {
  doc: Document;
  onClose: () => void;
  onSaved: () => void; // para recargar lista
};

export default function EditDocumentModal({ doc, onClose, onSaved }: Props) {
  const [title, setTitle] = useState(doc.title);
  const [categoryId, setCategoryId] = useState<number>(() => {
    // tu doc.Category viene como array, tomamos el primero
    const current = doc.Category?.[0]?.id;
    return typeof current === "number" ? current : 1;
  });

  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCats, setLoadingCats] = useState(true);
  const [saving, setSaving] = useState(false);

  const canSave = useMemo(() => {
    return title.trim().length > 0 && Number.isFinite(categoryId);
  }, [title, categoryId]);

  useEffect(() => {
    const loadCats = async () => {
      try {
        setLoadingCats(true);
        const data = await fetchCategories();
        setCategories(data);

        // si categoryId no existe en la lista, usa la primera disponible
        if (data.length > 0 && !data.some((c) => c.id === categoryId)) {
          setCategoryId(data[0].id);
        }
      } catch (e) {
        console.error(e);
        alert("No se pudieron cargar las categorías");
      } finally {
        setLoadingCats(false);
      }
    };

    loadCats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSave = async () => {
    if (!canSave) return;

    try {
      setSaving(true);
      await updateDocumentMetadata(doc.id, {
        title: title.trim(),
        categoryId,
      });
      onSaved();
      onClose();
    } catch {
      alert("No se pudo actualizar la metadata (revisa RLS/permisos).");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={overlay}>
      <div style={modal}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
          <h3 style={{ margin: 0 }}>Editar documento</h3>
          <button onClick={onClose} style={closeBtn}>✕</button>
        </div>

        <div style={{ marginTop: 12 }}>
          <label style={label}>Título</label>
          <input
            style={input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título del documento"
          />
        </div>

        <div style={{ marginTop: 12 }}>
          <label style={label}>Categoría</label>

          {loadingCats ? (
            <p>Cargando categorías...</p>
          ) : (
            <select
              style={input}
              value={categoryId}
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

        <div style={{ marginTop: 16, display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <button onClick={onClose}>Cancelar</button>
          <button onClick={handleSave} disabled={!canSave || saving || loadingCats}>
            {saving ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* estilos simples */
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
  width: "520px",
  maxWidth: "95vw",
  borderRadius: 10,
  padding: 16,
};

const closeBtn: React.CSSProperties = {
  cursor: "pointer",
};

const label: React.CSSProperties = {
  display: "block",
  marginBottom: 6,
  fontSize: 14,
};

const input: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #ddd",
};
