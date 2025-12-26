import Link from "next/link";
import LogoutButton from "@/components/LogoutButton";

export default function ViewerDashboard() {
  return (
    <div>
      <h1>Dashboard VIEWER</h1>
      <p>Consulta de documentos</p>

      <ul>
        <li>
          <Link href="/dashboard/viewer/documents">
            📄 Ver documentos
          </Link>
        </li>
      </ul>

      <LogoutButton />
    </div>
  );
}
