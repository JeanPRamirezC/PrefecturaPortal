import { supabase } from "@/lib/supabaseClient";

// 👁️ SOLO VER (iframe)
export async function getSignedViewUrl(path: string) {
  const { data, error } = await supabase.storage
    .from("documents")
    .createSignedUrl(path, 60, {
      download: false, // 🔑 NO descarga
    });

  if (error) throw error;
  return data.signedUrl;
}

// ⬇️ DESCARGAR
export async function getSignedDownloadUrl(path: string) {
  const { data, error } = await supabase.storage
    .from("documents")
    .createSignedUrl(path, 60, {
      download: true, // 🔑 fuerza descarga
    });

  if (error) throw error;
  return data.signedUrl;
}
