import { supabase } from "@/lib/supabaseClient";

export type Category = {
  id: number;
  name: string;
  isActive: boolean;
};

export async function fetchCategories() {
  const { data, error } = await supabase
    .from("Category")
    .select("id, name, isActive")
    .order("name", { ascending: true });

  if (error) throw error;

  // Por UI normalmente solo mostramos activas (admin puede ver todas por RLS, pero aquí filtramos)
  return (data ?? []).filter((c) => c.isActive) as Category[];
}
