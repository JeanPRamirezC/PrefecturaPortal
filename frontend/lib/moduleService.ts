import { supabase } from "@/lib/supabaseClient";
import { Module } from "@/types/module";

/* =========================
   FETCH MODULES BY DEPARTMENT
========================= */
export async function fetchModulesByDepartment(
  departmentId: number
): Promise<Module[]> {
  const { data, error } = await supabase
    .from("Module")
    .select(`
      id,
      name,
      departmentid,
      isactive,
      createdat
    `)
    .eq("departmentid", departmentId)
    .order("createdat", { ascending: false });

  if (error) {
    console.error("Error fetching modules:", error);
    throw error;
  }

  return data as Module[];
}

/* =========================
   TOGGLE ACTIVE (ADMIN)
========================= */
export async function toggleModuleActive(
  moduleId: number,
  currentValue: boolean
) {
  const { error } = await supabase
    .from("Module")
    .update({ isactive: !currentValue })
    .eq("id", moduleId);

  if (error) {
    console.error("Toggle module error:", error);
    throw error;
  }
}

/* =========================
   CREATE MODULE
========================= */
export async function createModule(payload: {
  name: string;
  departmentId: number;
}) {
  const { error } = await supabase.from("Module").insert({
    name: payload.name,
    departmentid: payload.departmentId,
    isactive: true,
  });

  if (error) throw error;
}

