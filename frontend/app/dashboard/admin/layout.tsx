"use client";

import { ReactNode } from "react";
import { useSupabase } from "@/hooks/useSupabase";
import AdminSidebar from "@/components/layout/AdminSidebar";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { role, loading } = useSupabase();

  if (loading) return <p>Verificando permisos…</p>;
  if (role !== "ADMIN") return <p>No autorizado</p>;

return (
  <div className="flex">
    <AdminSidebar />
    <main className="flex-1 p-6">{children}</main>
  </div>
);
}