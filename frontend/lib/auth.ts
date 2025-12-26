"use client";

import { supabase } from "@/lib/supabaseClient";
import { UserRole } from "@/types/role";

export async function getCurrentUserRole(): Promise<UserRole | null> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data, error } = await supabase
    .from("UserProfile")
    .select("role")
    .eq("id", user.id)
    .single();

  if (error) throw error;

  return data.role as UserRole;
}
