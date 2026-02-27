"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Department } from "@/types/department";
import { toggleDepartmentActive } from "@/lib/departmentService";
import DepartmentFormModal from "./DepartmentFormModal";
import Modal from "@/components/ui/Modal";

type Props = {
  department: Department;
  showCrud?: boolean;
  onChange?: () => void;
};

export default function DepartmentCard({
  department,
  showCrud = false,
  onChange,
}: Props) {
  const router = useRouter();
  const [showEdit, setShowEdit] = useState(false);
  const [loading, setLoading] = useState(false);

  /* =====================
     NAVEGACIÓN → MÓDULOS
  ===================== */
  const goToModules = () => {
    if (showCrud) return; // ⛔ no navegar en modo admin
    router.push(`/dashboard/admin/departments/${department.id}`);
  };

  /* =====================
     ACTIVAR / DESACTIVAR
  ===================== */
  const handleToggle = async (e: React.MouseEvent) => {
    e.stopPropagation(); // ⛔ evita navegación
    if (!confirm("¿Cambiar estado del departamento?")) return;

    try {
      setLoading(true);
      await toggleDepartmentActive(department.id, department.isActive);
      onChange?.();
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div
        style={{
          ...card,
          cursor: showCrud ? "default" : "pointer",
        }}
        onClick={goToModules}
      >
        <div>
          <h3
            style={{
              margin: 0,
              fontSize: 16,
              fontWeight: 600,
              color: "#111827", // ← ESTE ES EL COLOR QUE FALTA
            }}
          >
            {department.name}
          </h3>


          <span
            style={{
              fontSize: 13,
              fontWeight: 500,
              color: department.isActive ? "#16a34a" : "#dc2626",
            }}
          >
            {department.isActive ? "Activo" : "Inactivo"}
          </span>
        </div>

        {showCrud && (
          <div style={actions}>
            <button
              style={{
                ...btn,
                background: "#2563eb",
                borderColor: "#2563eb",
                color: "#fff",
              }}
              onClick={(e) => {
                e.stopPropagation();
                setShowEdit(true);
              }}
            >
              Editar
            </button>


            <button
              style={{
                ...btn,
                color: department.isActive ? "#dc2626" : "#16a34a",
              }}
              disabled={loading}
              onClick={handleToggle}
            >
              {department.isActive ? "Desactivar" : "Activar"}
            </button>
          </div>
        )}
      </div>

      {showEdit && (
        <Modal
          title="Editar departamento"
          onClose={() => setShowEdit(false)}
        >
          <DepartmentFormModal
            department={department}
            onSuccess={() => {
              setShowEdit(false);
              onChange?.();
            }}
          />
        </Modal>
      )}
    </>
  );
}

/* =====================
   ESTILOS
===================== */

const card: React.CSSProperties = {
  background: "#fff",
  borderRadius: 12,
  padding: 16,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
};

const actions: React.CSSProperties = {
  display: "flex",
  gap: 8,
};

const btn: React.CSSProperties = {
  background: "#f3f4f6",
  border: "1px solid #d1d5db",
  borderRadius: 6,
  padding: "6px 10px",
  fontSize: 13,
  cursor: "pointer",
};
