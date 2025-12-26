"use client";

import { Document } from "@/types/document";
import { UserRole } from "@/types/role";
import { toggleDocumentActive, softDeleteDocument, restoreDocument } from "@/lib/documentService";

type Props = {
  doc: Document;
  role: UserRole;
  onPreview: (path: string) => void;
  onChange: () => void;
  onEdit: () => void; // ✅ nuevo
};

export default function DocumentRow({ doc, role, onPreview, onChange, onEdit }: Props) {
  const handleToggle = async () => {
    try {
      await toggleDocumentActive(doc.id, doc.isActive);
      onChange();
    } catch {
      alert("No se pudo cambiar el estado del documento");
    }
  };

  const handleSoftDelete = async () => {
    const confirmed = confirm("¿Eliminar este documento?\nEsta acción se puede restaurar luego.");
    if (!confirmed) return;

    try {
      await softDeleteDocument(doc.id);
      onChange();
    } catch {
      alert("No se pudo eliminar el documento");
    }
  };

  const handleRestore = async () => {
    const confirmed = confirm("¿Restaurar este documento?");
    if (!confirmed) return;

    try {
      await restoreDocument(doc.id);
      onChange();
    } catch {
      alert("No se pudo restaurar el documento");
    }
  };

  const canEdit = role === "ADMIN" || role === "STAFF";

  return (
    <tr>
      <td>{doc.title}</td>
      <td>{doc.Category?.[0]?.name ?? "Sin categoría"}</td>
      <td>{doc.mimeType}</td>
      <td>{(doc.size / 1024).toFixed(2)} KB</td>
      <td>{doc.isActive ? "Activo" : "Inactivo"}</td>
      <td>{new Date(doc.createdAt).toLocaleDateString()}</td>

      <td style={{ display: "flex", gap: 8 }}>
        <button onClick={() => onPreview(doc.storagePath)}>Ver</button>

        {/* ✏️ EDITAR METADATA → ADMIN / STAFF */}
        {canEdit && <button onClick={onEdit}>Editar</button>}

        {/* 🔁 Activar / Desactivar → SOLO STAFF (propios, RLS manda) */}
        {role === "STAFF" && (
          <button onClick={handleToggle}>
            {doc.isActive ? "Desactivar" : "Activar"}
          </button>
        )}

        {/* 🗑️ Soft delete → SOLO ADMIN */}
        {role === "ADMIN" && !doc.deletedAt && (
          <button onClick={handleSoftDelete} style={{ color: "red" }}>
            Eliminar
          </button>
        )}

        {/* ♻️ Restaurar → SOLO ADMIN */}
        {role === "ADMIN" && doc.deletedAt && (
          <button onClick={handleRestore}>♻️ Restaurar</button>
        )}
      </td>
    </tr>
  );
}
