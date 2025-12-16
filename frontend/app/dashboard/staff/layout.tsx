"use client";

import { ReactNode } from "react";
import { useSupabase } from "@/hooks/useSupabase";

export default function StaffLayout({ children }: { children: ReactNode }) {
  const { role, loading } = useSupabase();

  if (loading) return <p>Verificando permisos...</p>;
  if (role !== "STAFF") return <p>No autorizado</p>;

  return <>{children}</>;
}
