import { Department } from "@/types/department";
import DepartmentCard from "./DepartmentCard";

type Props = {
  departments: Department[];
  showCrud?: boolean;
  onChange?: () => void;
};

export default function DepartmentGrid({
  departments,
  showCrud,
  onChange,
}: Props) {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      {departments.map((dept) => (
        <DepartmentCard
          key={dept.id}
          department={dept}
          showCrud={showCrud}
          onChange={onChange}
        />
      ))}
    </div>
  );
}

