"use client";

import { Document } from "@/types/document";
import { UserRole } from "@/types/role";
import {
  toggleDocumentActive,
  softDeleteDocument,
  restoreDocument,
} from "@/lib/documentService";

type Props = {
  doc: Document;
  role: UserRole;
  mode?: "active" | "mine";
  onPreview: (path: string) => void;
  onChange: () => void;
  onEdit: () => void;
};

export default function DocumentRow({
  doc,
  role,
  mode,
  onPreview,
  onChange,
  onEdit,
}: Props) {
  const handleToggle = async () => {
    await toggleDocumentActive(doc.id, doc.isActive);
    onChange();
  };

  const handleSoftDelete = async () => {
    if (!confirm("¿Eliminar este documento?")) return;
    await softDeleteDocument(doc.id);
    onChange();
  };

  const handleRestore = async () => {
    if (!confirm("¿Restaurar este documento?")) return;
    await restoreDocument(doc.id);
    onChange();
  };

  console.log("📄 DOC EN ROW:", doc.title, doc.category);


  return (
    <tr style={{ borderBottom: "1px solid #e5e7eb" }}>
      <td style={cell}>{doc.title}</td>
      <td style={cell}>{doc.category?.name ?? "Sin categoría"}</td>
      <td style={cell}>
        {new Date(doc.createdAt).toLocaleDateString()}
      </td>

      <td style={{ ...cell, minWidth: 180 }}>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {/* 👁️ VER → TODOS */}
          <button style={btn} onClick={() => onPreview(doc.storagePath)}>
            Ver
          </button>

          {/* ✏️ EDITAR → ADMIN o STAFF (MIS DOCS) */}
          {(role === "ADMIN" || (role === "STAFF" && mode === "mine")) && (
            <button style={btn} onClick={onEdit}>
              Editar
            </button>
          )}

          {/* 🔁 ACTIVAR / DESACTIVAR → STAFF (MIS DOCS) */}
          {role === "STAFF" && mode === "mine" && !doc.deletedAt && (
            <button style={btn} onClick={handleToggle}>
              {doc.isActive ? "Desactivar" : "Activar"}
            </button>
          )}

          {/* 🗑️ ELIMINAR → ADMIN */}
          {role === "ADMIN" && !doc.deletedAt && (
            <button style={{ ...btn, color: "#b91c1c" }} onClick={handleSoftDelete}>
              Eliminar
            </button>
          )}

          {/* ♻️ RESTAURAR → ADMIN */}
          {role === "ADMIN" && doc.deletedAt && (
            <button style={btn} onClick={handleRestore}>
              Restaurar
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}

const cell: React.CSSProperties = {
  padding: "10px 12px",
  fontSize: 14,
  color: "#111", // 🔥 texto negro (soluciona tu problema visual)
};

const btn: React.CSSProperties = {
  background: "#f3f4f6",
  border: "1px solid #d1d5db",
  borderRadius: 6,
  padding: "4px 8px",
  fontSize: 13,
  cursor: "pointer",
};
