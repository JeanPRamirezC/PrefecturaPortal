"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchActiveDepartments } from "@/lib/departmentService";
import type { Department } from "@/types/department";
import DepartmentGrid from "@/components/departments/DepartmentGrid";

export default function AdminDashboardClient() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchActiveDepartments()
      .then(setDepartments)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Cargando departamentos…</p>;

  return (
    <div>
      <h1>Dashboard ADMIN</h1>
      <p style={{ opacity: 0.8 }}>
        Acceso rápido a los departamentos del sistema
      </p>

      {/* 👇 SIN CRUD */}
      <DepartmentGrid departments={departments} showCrud={false} />

      <div style={{ marginTop: 18 }}>
        <Link href="/dashboard/admin/departments" style={{ color: "#60a5fa" }}>
          Administrar departamentos →
        </Link>
      </div>
    </div>
  );
}
