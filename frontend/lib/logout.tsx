// frontend/lib/logout.ts
import { supabase } from "@/lib/supabaseClient";


export async function logout() {
  await supabase.auth.signOut();

  // 🔥 fuerza limpieza total de cookies + estado
  window.location.replace("/login");
}
