import Sidebar from "./Sidebar";

export default function ViewerSidebar() {
  return (
    <Sidebar
      role="VIEWER"
      links={[
        { href: "/dashboard/viewer", label: "Dashboard", icon: "📊" },
        {
          href: "/dashboard/viewer/documents",
          label: "Documentos",
          icon: "📄",
        },
        { href: "/dashboard/viewer/profile", label: "Perfil", icon: "👤" },
      ]}
    />
  );
}
