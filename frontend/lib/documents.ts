import { supabase } from "@/lib/supabaseClient";

type UploadDocumentParams = {
  file: File;
  title: string;
  categoryId: number;
};

export async function uploadDocument({
  file,
  title,
  categoryId,
}: UploadDocumentParams) {
  // 1️⃣ Obtener sesión
  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (sessionError || !session) {
    console.error("SESSION ERROR:", sessionError);
    throw new Error("No hay sesión activa");
  }

  const userId = session.user.id;

  // 2️⃣ Construir path del archivo
  const fileExt = file.name.split(".").pop();
  const filePath = `${userId}/${Date.now()}.${fileExt}`;

  console.log("STORAGE PATH:", filePath);

  // 3️⃣ SUBIR ARCHIVO A STORAGE (🔥 AQUÍ VA LO QUE PREGUNTASTE)
  const { error: uploadError } = await supabase.storage
    .from("documents")
    .upload(filePath, file);

  console.log("STORAGE UPLOAD ERROR:", uploadError);

  if (uploadError) {
    throw uploadError;
  }

  // 4️⃣ Payload EXACTO que se envía a la BD
  const insertPayload = {
    title,
    filename: file.name,
    mimeType: file.type,
    size: file.size,
    storagePath: filePath,
    isActive: true,
    uploadedById: userId,
    categoryId,
  };

  console.log("INSERT DOCUMENT PAYLOAD:", insertPayload);

  // 5️⃣ INSERTAR EN TABLA Document
  const { error: insertError } = await supabase
    .from("Document")
    .insert(insertPayload);

  console.log("DB INSERT ERROR:", insertError);

  if (insertError) {
    throw insertError;
  }

  return true;
}
