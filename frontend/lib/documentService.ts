// frontend/lib/documentService.ts
import { supabase } from "@/lib/supabaseClient";
import { Document } from "@/types/document";

/* =========================
   FETCH
========================= */
export async function fetchDocuments(): Promise<Document[]> {
    const { data, error } = await supabase
        .from("Document")
        .select(`
        id,
        title,
        filename,
        mimeType,
        size,
        storagePath,
        isActive,
        createdAt,
        deletedAt,
        Category (
            id,
            name
        )
    `)
        .order("createdAt", { ascending: false });

    if (error) {
        console.error("Error fetching documents:", error);
        throw error;
    }

    return data as Document[];
}

/* =========================
   TOGGLE ACTIVE (STAFF / ADMIN)
========================= */
export async function toggleDocumentActive(
    documentId: number,
    currentValue: boolean
) {
    const { error } = await supabase
        .from("Document")
        .update({ isActive: !currentValue })
        .eq("id", documentId);

    if (error) {
        console.error("Toggle error:", error);
        throw error;
    }
}

export async function softDeleteDocument(documentId: number) {
    const { error } = await supabase
        .from("Document")
        .update({ deletedAt: new Date().toISOString() })
        .eq("id", documentId);

    if (error) {
        console.error("Soft delete error:", error);
        throw error;
    }
}

export async function restoreDocument(documentId: number) {
  const { error } = await supabase
    .from("Document")
    .update({ deletedAt: null })
    .eq("id", documentId);

  if (error) {
    console.error("Restore error:", error);
    throw error;
  }
}

export async function updateDocumentMetadata(
  documentId: number,
  payload: { title: string; categoryId: number }
) {
  const { error } = await supabase
    .from("Document")
    .update({
      title: payload.title,
      categoryId: payload.categoryId,
    })
    .eq("id", documentId);

  if (error) {
    console.error("Update metadata error:", error);
    throw error;
  }
}