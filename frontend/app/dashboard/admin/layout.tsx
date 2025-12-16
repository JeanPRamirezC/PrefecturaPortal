"use client";

import { ReactNode } from "react";
import { useSupabase } from "@/hooks/useSupabase";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { role, loading } = useSupabase();

  if (loading) return <p>Verificando permisos...</p>;
  if (role !== "ADMIN") return <p>No autorizado</p>;

  return <>{children}</>;
}
