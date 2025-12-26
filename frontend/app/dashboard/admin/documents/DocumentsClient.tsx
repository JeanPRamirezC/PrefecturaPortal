"use client";

import { useEffect, useState } from "react";
import { getCurrentUserRole } from "@/lib/auth";
import DocumentList from "@/components/documents/DocumentList";
import { UserRole } from "@/types/role";

export default function DocumentsClient() {
  const [role, setRole] = useState<UserRole | null>(null);

  useEffect(() => {
    getCurrentUserRole().then(setRole);
  }, []);

  if (!role) return <p>Cargando permisos...</p>;

  return <DocumentList role={role} />;
}
