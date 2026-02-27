"use client";

import { Module } from "@/types/module";
import ModuleCard from "./ModuleCard";

type Props = {
  modules: Module[];
  onChange: () => void;
};

export default function ModuleGrid({ modules, onChange }: Props) {
  return (
    <div style={grid}>
      {modules.map((module) => (
        <ModuleCard
          key={module.id}
          module={module}
          onChange={onChange}
        />
      ))}
    </div>
  );
}

const grid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
  gap: 20,
};
