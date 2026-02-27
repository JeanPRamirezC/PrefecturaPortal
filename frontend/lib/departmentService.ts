// frontend/components/departments/departmentService.ts
import { supabase } from "@/lib/supabaseClient";
import type { Department } from "@/types/department";

export async function fetchDepartments(): Promise<Department[]> {
  const { data, error } = await supabase
    .from("Department")
    .select("id, name, isActive, createdAt")
    .order("createdAt", { ascending: false });

  if (error) throw error;
  return data ?? [];
}


export async function createDepartment(name: string) {
  const { error } = await supabase
    .from("Department")
    .insert({ name });

  if (error) throw error;
}

export async function updateDepartment(id: number, name: string) {
  const { error } = await supabase
    .from("Department")
    .update({ name })
    .eq("id", id);

  if (error) throw error;
}

export async function toggleDepartmentActive(
  departmentId: number,
  currentValue: boolean
) {
  const { error } = await supabase
    .from("Department")
    .update({ isActive: !currentValue })
    .eq("id", departmentId);

  if (error) throw error;
}


export async function fetchActiveDepartments(): Promise<Department[]> {
  const all = await fetchDepartments();
  return all.filter((d) => d.isActive);
}


