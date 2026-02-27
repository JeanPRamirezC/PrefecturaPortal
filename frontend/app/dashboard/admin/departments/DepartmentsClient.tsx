"use client";

import { useEffect, useState } from "react";
import { fetchDepartments } from "@/lib/departmentService";
import type { Department } from "@/types/department";

import DepartmentGrid from "@/components/departments/DepartmentGrid";
import DepartmentFormModal from "@/components/departments/DepartmentFormModal";
import Modal from "@/components/ui/Modal";

export default function DepartmentsClient() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);

  const loadDepartments = async () => {
    try {
      setLoading(true);
      const data = await fetchDepartments(); // 🔥 TODOS
      setDepartments(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  if (loading) return <p>Cargando departamentos…</p>;

  return (
    <>
      <div style={header}>
        <h1>Administrar departamentos</h1>
        <button style={primaryBtn} onClick={() => setShowCreate(true)}>
          + Nuevo departamento
        </button>
      </div>

      <DepartmentGrid
        departments={departments}
        showCrud={true}
        onChange={loadDepartments}
      />

      {showCreate && (
        <Modal title="Nuevo departamento" onClose={() => setShowCreate(false)}>
          <DepartmentFormModal
            onSuccess={() => {
              setShowCreate(false);
              loadDepartments();
            }}
          />
        </Modal>
      )}
    </>
  );
}

const header: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 20,
};

const primaryBtn: React.CSSProperties = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "10px 14px",
  borderRadius: 8,
  cursor: "pointer",
};
