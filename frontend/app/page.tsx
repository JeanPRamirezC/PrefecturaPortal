"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSupabase } from "@/hooks/useSupabase";

export default function Home() {
  const { session, role, loading } = useSupabase();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!session) {
      router.replace("/login");
      return;
    }

    if (role === "ADMIN") router.replace("/dashboard/admin");
    else if (role === "STAFF") router.replace("/dashboard/staff");
    else if (role === "VIEWER") router.replace("/dashboard/viewer");
  }, [loading, session, role, router]);

  return <p>Cargando portal...</p>;
}
