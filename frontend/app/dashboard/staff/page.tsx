import Link from "next/link";
import LogoutButton from "@/components/LogoutButton";

export default function StaffDashboard() {
  return (
    <div>
      <h1>Dashboard STAFF</h1>
      <p>Gestión de documentos</p>

      <ul>
        <li>
          <Link href="/dashboard/staff/documents">
            📄 Documentos
          </Link>
        </li>
      </ul>

      <LogoutButton />
    </div>
  );
}
