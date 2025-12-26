"use client";

import { useEffect, useState } from "react";
import { fetchDocuments } from "@/lib/documentService";
import DocumentRow from "./DocumentRow";
import PdfModal from "./PdfModal";
import EditDocumentModal from "./EditDocumentModal";
import { Document } from "@/types/document";
import { UserRole } from "@/types/role";

type Props = { role: UserRole };

export default function DocumentList({ role }: Props) {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);

  const [previewPath, setPreviewPath] = useState<string | null>(null);
  const [editingDoc, setEditingDoc] = useState<Document | null>(null);

  const loadDocuments = async () => {
    setLoading(true);
    const data = await fetchDocuments();
    setDocuments(data);
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadDocuments();
  }, []);

  if (loading) return <p>Cargando documentos...</p>;

  const visibleDocuments =
    role === "ADMIN" ? documents : documents.filter((doc) => doc.deletedAt === null);

  return (
    <>
      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>Título</th>
            <th>Categoría</th>
            <th>Tipo</th>
            <th>Tamaño</th>
            <th>Estado</th>
            <th>Fecha</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {visibleDocuments.map((doc) => (
            <DocumentRow
              key={doc.id}
              doc={doc}
              role={role}
              onPreview={(path) => setPreviewPath(path)}
              onChange={loadDocuments}
              onEdit={() => setEditingDoc(doc)}
            />
          ))}
        </tbody>
      </table>

      {previewPath && (
        <PdfModal storagePath={previewPath} onClose={() => setPreviewPath(null)} />
      )}

      {editingDoc && (
        <EditDocumentModal
          doc={editingDoc}
          onClose={() => setEditingDoc(null)}
          onSaved={loadDocuments}
        />
      )}
    </>
  );
}
