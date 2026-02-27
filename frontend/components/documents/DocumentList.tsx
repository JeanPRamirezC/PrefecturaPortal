"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { fetchDocuments } from "@/lib/documentService";

import DocumentRow from "./DocumentRow";
import PdfModal from "./PdfModal";
import EditDocumentModal from "./EditDocumentModal";
import DocumentsToolbar from "./DocumentsToolbar";
import UploadDocumentForm from "./UploadDocumentForm";
import Modal from "@/components/ui/Modal";

import { Document } from "@/types/document";
import { UserRole } from "@/types/role";

type Props = {
  role: UserRole;
  mode?: "active" | "mine"; // usado por STAFF
};

export default function DocumentList({ role, mode = "active" }: Props) {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);

  const [previewPath, setPreviewPath] = useState<string | null>(null);
  const [editingDoc, setEditingDoc] = useState<Document | null>(null);
  const [showUpload, setShowUpload] = useState(false);
  const [search, setSearch] = useState("");

  /* =========================
     USER ID
  ========================= */
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUserId(data.user?.id ?? null);
    });
  }, []);

  /* =========================
     LOAD DOCUMENTS
  ========================= */
  const loadDocuments = async () => {
    setLoading(true);
    const data = await fetchDocuments();

    console.log("📦 DOCUMENTS EN DOCUMENTLIST:", data);
    console.log("📂 CATEGORY DEL PRIMERO:", data[0]?.category);

    setDocuments(data);
    setLoading(false);
  };


  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadDocuments();
  }, []);

  if (loading) return <p>Cargando documentos…</p>;

  /* =========================
     FILTRADO POR ROL + MODO
  ========================= */
  const visibleDocuments = (() => {
    if (role === "ADMIN") return documents;

    if (role === "STAFF") {
      if (mode === "mine") {
        return documents.filter(
          (doc) => doc.uploadedById === userId && !doc.deletedAt
        );
      }

      // active
      return documents.filter(
        (doc) => doc.isActive && !doc.deletedAt
      );
    }

    // VIEWER
    return documents.filter(
      (doc) => doc.isActive && !doc.deletedAt
    );
  })();

  const filtered = visibleDocuments.filter((doc) =>
    doc.title.toLowerCase().includes(search.toLowerCase())
  );



  return (
    <>
      {/* TOOLBAR */}
      <DocumentsToolbar
        search={search}
        setSearch={setSearch}
        onCreate={
          role !== "VIEWER"
            ? () => setShowUpload(true)
            : undefined
        }
      />

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Título</th>
            <th>Categoría</th>
            <th>Fecha</th>
            <th style={{ width: 180 }}>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((doc) => (
            <DocumentRow
              key={doc.id}
              doc={doc}
              role={role}
              mode={mode}
              onPreview={setPreviewPath}
              onChange={loadDocuments}
              onEdit={() => setEditingDoc(doc)}
            />
          ))}
        </tbody>
      </table>

      {/* 👁️ VER PDF */}
      {previewPath && (
        <PdfModal
          storagePath={previewPath}
          onClose={() => setPreviewPath(null)}
        />
      )}

      {/* ✏️ EDITAR */}
      {editingDoc && (
        <EditDocumentModal
          doc={editingDoc}
          onClose={() => setEditingDoc(null)}
          onSaved={loadDocuments}
        />
      )}

      {/* ⬆️ SUBIR */}
      {showUpload && (
        <Modal title="Subir documento" onClose={() => setShowUpload(false)}>
          <UploadDocumentForm
            onSuccess={() => {
              setShowUpload(false);
              loadDocuments();
            }}
          />
        </Modal>
      )}
    </>
  );
}

const styles: Record<string, React.CSSProperties> = {
  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "#fff",
    borderRadius: 8,
    overflow: "hidden",
  },
};
