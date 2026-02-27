"use client";

import React from "react";

type Props = {
  search: string;
  setSearch: (v: string) => void;
  onCreate: () => void;
};

export default function CategoriesToolbar({ search, setSearch, onCreate }: Props) {
  return (
    <div style={styles.wrap}>
      <div>
        <h2 style={styles.title}>Categorías</h2>
        <p style={styles.subtitle}>Administra las categorías del sistema</p>
      </div>

      <div style={styles.right}>
        <input
          placeholder="Buscar categoría…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />
        <button onClick={onCreate} style={styles.primaryBtn}>
          + Nueva categoría
        </button>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrap: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 14,
  },
  title: { margin: 0, fontSize: 20, fontWeight: 700 },
  subtitle: { margin: "4px 0 0", fontSize: 13, opacity: 0.75 },
  right: { display: "flex", gap: 10, alignItems: "center" },
  input: {
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #d1d5db",
    width: 240,
    color: "#111", // ✅ texto negro
    background: "#fff",
  },
  primaryBtn: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "10px 12px",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600,
  },
};
