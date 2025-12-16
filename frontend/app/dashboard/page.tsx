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

    if (!role) return;

    switch (role) {
      case "ADMIN":
        router.replace("/dashboard/admin");
        break;
      case "STAFF":
        router.replace("/dashboard/staff");
        break;
      case "VIEWER":
        router.replace("/dashboard/viewer");
        break;
    }
  }, [loading, session, role, router]);

  return <p>Cargando portal...</p>;
}
