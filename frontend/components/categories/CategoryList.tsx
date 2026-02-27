"use client";

import React, { useEffect, useState } from "react";
import { fetchCategories } from "@/lib/categoryService";
import { Category } from "@/types/category";
import CategoriesToolbar from "./CategoriesToolbar";
import CategoryRow from "./CategoryRow";
import CreateCategoryModal from "./CreateCategoryModal";
import EditCategoryModal from "./EditCategoryModal";

export default function CategoryList() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);

  const load = async () => {
    setLoading(true);
    const data = await fetchCategories();
    setCategories(data);
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  if (loading) return <p>Cargando categorías…</p>;

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <CategoriesToolbar
        search={search}
        setSearch={setSearch}
        onCreate={() => setCreating(true)}
      />

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={th}>Nombre</th>
            <th style={th}>Estado</th>
            <th style={th}>Creación</th>
            <th style={{ ...th, width: 220 }}>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((cat) => (
            <CategoryRow
              key={cat.id}
              cat={cat}
              onEdit={() => setEditing(cat)}
              onChange={load}
            />
          ))}
        </tbody>
      </table>

      {creating && (
        <CreateCategoryModal
          onClose={() => setCreating(false)}
          onSaved={load}
        />
      )}

      {editing && (
        <EditCategoryModal
          category={editing}
          onClose={() => setEditing(null)}
          onSaved={load}
        />
      )}
    </>
  );
}

const styles: Record<string, React.CSSProperties> = {
  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "#fff",
    borderRadius: 10,
    overflow: "hidden",
  },
};

const th: React.CSSProperties = {
  textAlign: "left",
  fontSize: 13,
  padding: "12px 12px",
  background: "#f9fafb",
  borderBottom: "1px solid #e5e7eb",
  color: "#111", // ✅ texto negro
};
