"use client";

import { useEffect, useState } from "react";
import { fetchModulesByDepartment } from "@/lib/moduleService";
import { Module } from "@/types/module";
import ModuleGrid from "@/components/modules/ModuleGrid";


type Props = {
  departmentId: number;
};

export default function ModulesClient({ departmentId }: Props) {
  const [modules, setModules] = useState<Module[]>([]);
  const [loading, setLoading] = useState(true);

  const loadModules = async () => {
    setLoading(true);
    const data = await fetchModulesByDepartment(departmentId);
    setModules(data);
    setLoading(false);
  };

  useEffect(() => {
    loadModules();
  }, [departmentId]);

  if (loading) return <p>Cargando módulos…</p>;

  return (
    <div>
      <h1>Módulos</h1>

      {modules.length === 0 && <p>No hay módulos</p>}

      <ModuleGrid
        modules={modules}
        onChange={loadModules}
      />
    </div>
  );
}

