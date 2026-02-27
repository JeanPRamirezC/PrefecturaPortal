import Sidebar from "./Sidebar";

export default function AdminSidebar() {
  return (
    <Sidebar
      role="ADMIN"
      links={[
        { href: "/dashboard/admin", label: "Dashboard", icon: "📊" },
        { href: "/dashboard/admin/documents", label: "Documentos", icon: "📄" },
        { href: "/dashboard/admin/categories", label: "Categorías", icon: "📁" },
        { href: "/dashboard/admin/users", label: "Usuarios", icon: "👤" },
      ]}
    />
  );
}
