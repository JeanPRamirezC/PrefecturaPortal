import ModulesClient from "./ModulesClient";

type PageProps = {
  params: Promise<{
    departmentId: string;
  }>;
};

export default async function DepartmentModulesPage({ params }: PageProps) {
  const { departmentId } = await params; // 🔥 CLAVE

  const departmentIdNumber = Number(departmentId);

  if (Number.isNaN(departmentIdNumber)) {
    return <p>Departamento inválido</p>;
  }

  return <ModulesClient departmentId={departmentIdNumber} />;
}
