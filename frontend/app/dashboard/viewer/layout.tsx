"use client";

import { ReactNode } from "react";
import { useSupabase } from "@/hooks/useSupabase";
import ViewerSidebar from "@/components/layout/ViewerSidebar";

export default function ViewerLayout({ children }: { children: ReactNode }) {
  const { role, loading } = useSupabase();

  if (loading) return <p>Verificando permisos...</p>;
  if (role !== "VIEWER") return <p>No autorizado</p>;

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <ViewerSidebar />
      <main style={styles.main}>{children}</main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  main: {
    flex: 1,
    padding: 24,
    background: "#f8fafc",
  },
};
