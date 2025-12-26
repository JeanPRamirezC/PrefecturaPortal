import Link from "next/link";
import LogoutButton from "@/components/LogoutButton";

export default function AdminDashboard() {
  return (
    <div>
      <h1>Dashboard ADMIN</h1>
      <p>Gestión del sistema</p>

      <ul>
        <li><Link href="/dashboard/admin/documents">📄 Documentos</Link></li>
        <li><Link href="/dashboard/admin/categories">📁 Categorías</Link></li>
        <li><Link href="/dashboard/admin/users">👤 Usuarios</Link></li>
      </ul>

      <LogoutButton />
    </div>
  );
}
