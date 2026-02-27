"use client";

import { Module } from "@/types/module";
import { toggleModuleActive } from "@/lib/moduleService";

type Props = {
  module: Module;
  onChange: () => void;
};

export default function ModuleCard({ module, onChange }: Props) {
  const handleToggle = async () => {
    await toggleModuleActive(module.id, module.isactive);
    onChange();
  };

  return (
    <div style={card}>
      <h3
        style={{
          margin: 0,
          fontSize: 15,
          fontWeight: 600,
          color: "#111827",
        }}
      >
        {module.name}
      </h3>


      <span
        style={{
          ...badge,
          background: module.isactive ? "#dcfce7" : "#fee2e2",
          color: module.isactive ? "#166534" : "#991b1b",
        }}
      >
        {module.isactive ? "Activo" : "Inactivo"}
      </span>

      <button style={btn} onClick={handleToggle}>
        {module.isactive ? "Desactivar" : "Activar"}
      </button>
    </div>
  );
}

const card: React.CSSProperties = {
  background: "#fff",
  borderRadius: 12,
  padding: 16,
  boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
  display: "flex",
  flexDirection: "column",
  gap: 12,
};

const badge: React.CSSProperties = {
  alignSelf: "flex-start",
  padding: "4px 10px",
  borderRadius: 999,
  fontSize: 12,
  fontWeight: 600,
};

const btn: React.CSSProperties = {
  marginTop: "auto",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "8px 12px",
  borderRadius: 8,
  cursor: "pointer",
};
