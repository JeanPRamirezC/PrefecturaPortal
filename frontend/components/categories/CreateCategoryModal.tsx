"use client";

import React, { useState } from "react";
import Modal from "@/components/ui/Modal";
import { createCategory } from "@/lib/categoryService";

type Props = {
  onClose: () => void;
  onSaved: () => void;
};

export default function CreateCategoryModal({ onClose, onSaved }: Props) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!name.trim()) return alert("El nombre es obligatorio");

    try {
      setLoading(true);
      await createCategory({ name });
      onSaved();
      onClose();
    } catch (err) {
      console.error(err);
      alert("No se pudo crear la categoría");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal title="Nueva categoría" onClose={onClose}>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <label style={label}>
          Nombre
          <input
            placeholder="Ej: Contratos, Oficios, Memorandos…"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={input}
          />
        </label>

        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button style={btnGhost} onClick={onClose} disabled={loading}>
            Cancelar
          </button>
          <button style={btnPrimary} onClick={handleCreate} disabled={loading}>
            {loading ? "Creando…" : "Crear"}
          </button>
        </div>
      </div>
    </Modal>
  );
}

const label: React.CSSProperties = { display: "flex", flexDirection: "column", gap: 6, color: "#111" };

const input: React.CSSProperties = {
  padding: 10,
  borderRadius: 8,
  border: "1px solid #d1d5db",
  color: "#111",
  background: "#fff",
};

const btnPrimary: React.CSSProperties = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "10px 12px",
  borderRadius: 8,
  cursor: "pointer",
  fontWeight: 600,
};

const btnGhost: React.CSSProperties = {
  background: "#fff",
  color: "#111",
  border: "1px solid #d1d5db",
  padding: "10px 12px",
  borderRadius: 8,
  cursor: "pointer",
};
