import Link from "next/link";

export default function StaffDashboard() {
  return (
    <div style={styles.page}>
      <h1 style={styles.h1}>Dashboard STAFF</h1>
      <p style={styles.p}>Gestiona documentos y mantén el estado actualizado.</p>

      <div style={styles.grid}>
        <Link href="/dashboard/staff/documents/active" style={styles.card}>
          <div style={styles.cardTitle}>📄 Documentos Activos</div>
          <div style={styles.cardDesc}>Revisa y visualiza documentos disponibles</div>
        </Link>

        <Link href="/dashboard/staff/documents/mine" style={styles.card}>
          <div style={styles.cardTitle}>🗂️ Mis documentos</div>
          <div style={styles.cardDesc}>Tus documentos (incluye inactivos propios)</div>
        </Link>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: { maxWidth: 1100 },
  h1: { fontSize: 26, fontWeight: 800, marginBottom: 6 },
  p: { color: "#4b5563", marginBottom: 18 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 },
  card: {
    background: "#fff",
    borderRadius: 12,
    padding: 16,
    border: "1px solid #e5e7eb",
    textDecoration: "none",
    color: "inherit",
    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
  },
  cardTitle: { fontWeight: 800, marginBottom: 6 },
  cardDesc: { color: "#6b7280", fontSize: 14 },
};
