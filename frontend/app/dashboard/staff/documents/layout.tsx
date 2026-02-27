import Link from "next/link";

export default function StaffDocumentsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ maxWidth: 1200 }}>
      <h1 style={styles.h1}>Documentos</h1>
      <p style={styles.p}>Vista y acciones según tu rol STAFF.</p>

      <div style={styles.tabs}>
        <Link href="/dashboard/staff/documents/active" style={styles.tab}>
          Activos
        </Link>
        <Link href="/dashboard/staff/documents/mine" style={styles.tab}>
          Mis documentos
        </Link>
      </div>

      <div style={styles.content}>{children}</div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  h1: { fontSize: 24, fontWeight: 900, marginBottom: 4 },
  p: { color: "#6b7280", marginBottom: 14 },
  tabs: { display: "flex", gap: 10, marginBottom: 14 },
  tab: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    padding: "8px 12px",
    borderRadius: 10,
    textDecoration: "none",
    color: "#111827",
    fontWeight: 600,
    fontSize: 14,
  },
  content: { background: "transparent" },
};
