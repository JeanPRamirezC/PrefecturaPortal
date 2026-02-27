"use client";

import { useState } from "react";
import { createDepartment } from "@/lib/departmentService";
import type { Department } from "@/types/department";


type Props = {
  department?: Department; 
  onSuccess: () => void;
};


export default function DepartmentFormModal({ onSuccess }: Props) {
    const [name, setName] = useState("");
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        if (!name.trim()) return;

        setSaving(true);
        await createDepartment(name.trim());
        setSaving(false);
        onSuccess();
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <label style={{ fontWeight: 500, color: "#111827" }}>
  Nombre del departamento
</label>

            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={input}
            />

            <button onClick={handleSave} disabled={saving}>
                {saving ? "Guardando…" : "Crear"}
            </button>
        </div>
    );
}

const input: React.CSSProperties = {
  padding: 10,
  borderRadius: 8,
  border: "1px solid #d1d5db",
  fontSize: 14,
  color: "#111827",          // 🔥 texto visible
  backgroundColor: "#fff",
};

const primaryBtn: React.CSSProperties = {
  background: "#2563eb",
  color: "#ffffff",
  border: "none",
  borderRadius: 8,
  padding: "10px 14px",
  fontSize: 14,
  fontWeight: 500,
  cursor: "pointer",
};
