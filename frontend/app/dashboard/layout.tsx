export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div style={{ padding: 24 }}>
      <header style={{ marginBottom: 24 }}>
        <h2>Prefectura Portal</h2>
      </header>

      <main>{children}</main>
    </div>
  );
}
