"use client";

import { ReactNode } from "react";
import { useSupabase } from "@/hooks/useSupabase";
import StaffSidebar from "@/components/layout/StaffSidebar";

export default function StaffLayout({ children }: { children: ReactNode }) {
  const { role, loading } = useSupabase();

  if (loading) return <p>Verificando permisos...</p>;
  if (role !== "STAFF") return <p>No autorizado</p>;

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <StaffSidebar />
      <main style={{ flex: 1, padding: 24, background: "#f1f5f9" }}>
        {children}
      </main>
    </div>
  );
}

