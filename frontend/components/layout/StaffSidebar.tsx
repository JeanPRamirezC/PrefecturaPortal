import Sidebar from "./Sidebar";

export default function StaffSidebar() {
  return (
    <Sidebar
      role="STAFF"
      links={[
        { href: "/dashboard/staff", label: "Dashboard", icon: "📊" },
        { href: "/dashboard/staff/documents/active", label: "Documentos activos", icon: "📄" },
        { href: "/dashboard/staff/documents/mine", label: "Mis documentos", icon: "📂" },
        { href: "/dashboard/staff/profile", label: "Perfil", icon: "👤" },
      ]}
    />
  );
}
