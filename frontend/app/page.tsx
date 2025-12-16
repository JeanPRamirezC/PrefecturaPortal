"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSupabase } from "@/hooks/useSupabase";

export default function Home() {
  const { session, role, loading } = useSupabase();
  const router = useRouter();

  useEffect(() => {
    if (loading || !session || !role) return;

    if (role === "ADMIN") router.replace("/dashboard/admin");
    if (role === "STAFF") router.replace("/dashboard/staff");
    if (role === "VIEWER") router.replace("/dashboard/viewer");
  }, [role, loading, session, router]);

  return <p>Cargando portal...</p>;
}
