import { supabase } from "@/lib/supabaseClient";
import { Category } from "@/types/category";

/* =========================
   FETCH
========================= */
export async function fetchCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from("Category")
    .select("id,name,isActive,createdAt")
    .order("createdAt", { ascending: false });

  if (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }

  return (data ?? []) as Category[];
}

/* =========================
   CREATE (ADMIN)
========================= */
export async function createCategory(payload: { name: string }) {
  const name = payload.name.trim();

  const { error } = await supabase
    .from("Category")
    .insert({ name, isActive: true });

  if (error) {
    console.error("Create category error:", error);
    throw error;
  }
}

/* =========================
   UPDATE (ADMIN)
========================= */
export async function updateCategory(
  categoryId: number,
  payload: { name: string }
) {
  const name = payload.name.trim();

  const { error } = await supabase
    .from("Category")
    .update({ name })
    .eq("id", categoryId);

  if (error) {
    console.error("Update category error:", error);
    throw error;
  }
}

/* =========================
   TOGGLE ACTIVE (ADMIN)
========================= */
export async function toggleCategoryActive(categoryId: number, current: boolean) {
  const { error } = await supabase
    .from("Category")
    .update({ isActive: !current })
    .eq("id", categoryId);

  if (error) {
    console.error("Toggle category error:", error);
    throw error;
  }
}
export type { Category };

