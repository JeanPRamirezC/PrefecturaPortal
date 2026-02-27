"use client";

import { useState } from "react";
import { createModule } from "@/lib/moduleService";

type Props = {
  departmentId: number;
  onSuccess: () => void;
};

export default function ModuleFormModal({ departmentId, onSuccess }: Props) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!name.trim()) return;

    try {
      setLoading(true);
      await createModule({
        name: name.trim(),
        departmentId,
      });
      onSuccess();
    } catch (e) {
      alert("No se pudo crear el módulo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <label>Nombre del módulo</label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={input}
      />

      <div style={{ marginTop: 16, display: "flex", justifyContent: "flex-end" }}>
        <button onClick={handleCreate} disabled={loading}>
          {loading ? "Creando..." : "Crear módulo"}
        </button>
      </div>
    </div>
  );
}

const input: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 8,
  border: "1px solid #ccc",
  marginTop: 8,
};
