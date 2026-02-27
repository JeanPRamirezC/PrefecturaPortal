"use client";

import React from "react";
import { Category } from "@/types/category";
import { toggleCategoryActive } from "@/lib/categoryService";

type Props = {
  cat: Category;
  onEdit: () => void;
  onChange: () => void;
};

export default function CategoryRow({ cat, onEdit, onChange }: Props) {
  const handleToggle = async () => {
    try {
      await toggleCategoryActive(cat.id, cat.isActive);
      onChange();
    } catch {
      alert("No se pudo cambiar el estado de la categoría");
    }
  };

  const badgeStyle: React.CSSProperties = {
    padding: "4px 10px",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
    display: "inline-block",
    background: cat.isActive ? "#dcfce7" : "#fee2e2",
    color: cat.isActive ? "#166534" : "#991b1b",
  };

  return (
    <tr style={{ borderBottom: "1px solid #e5e7eb" }}>
      <td style={cell}>{cat.name}</td>

      <td style={cell}>
        <span style={badgeStyle}>{cat.isActive ? "Activa" : "Inactiva"}</span>
      </td>

      <td style={cell}>{new Date(cat.createdAt).toLocaleDateString()}</td>

      <td style={{ ...cell, width: 220 }}>
        <div style={{ display: "flex", gap: 8 }}>
          <button style={btn} onClick={onEdit}>
            Editar
          </button>

          <button style={btn} onClick={handleToggle}>
            {cat.isActive ? "Desactivar" : "Activar"}
          </button>
        </div>
      </td>
    </tr>
  );
}

const cell: React.CSSProperties = {
  padding: "12px 12px",
  fontSize: 14,
  color: "#111", // ✅ texto negro
};

const btn: React.CSSProperties = {
  background: "#f3f4f6",
  border: "1px solid #d1d5db",
  borderRadius: 8,
  padding: "6px 10px",
  fontSize: 13,
  cursor: "pointer",
  color: "#111",
};
