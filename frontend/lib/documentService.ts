// frontend/lib/documentService.ts
import { supabase } from "@/lib/supabaseClient";
import { Document } from "@/types/document";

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
      uploadedById,
      category:Category (
        id,
        name
      )
    `)
    .order("createdAt", { ascending: false });

  if (error) {
    console.error("❌ Error fetching documents:", error);
    throw error;
  }

  // 🔍 LOG 1: ver TODO lo que llega
  console.log("📦 RAW DATA FROM SUPABASE:", data);

  // 🔍 LOG 2: ver SOLO el primer documento (más claro)
  if (data && data.length > 0) {
    console.log("📄 FIRST DOCUMENT RAW:", data[0]);
    console.log("📂 FIRST DOCUMENT category field:", (data[0] as any).category);
    console.log("📂 FIRST DOCUMENT Category field:", (data[0] as any).Category);
  }

  // 🔥 NORMALIZACIÓN (array → objeto)
  return (data ?? []).map((doc: any) => ({
    id: doc.id,
    title: doc.title,
    filename: doc.filename,
    mimeType: doc.mimeType,
    size: doc.size,
    storagePath: doc.storagePath,
    isActive: doc.isActive,
    createdAt: doc.createdAt,
    deletedAt: doc.deletedAt,
    uploadedById: doc.uploadedById,
    category: doc.category ?? null,
  }));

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