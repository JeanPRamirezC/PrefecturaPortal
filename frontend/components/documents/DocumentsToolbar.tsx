"use client";

type Props = {
  search: string;
  setSearch: (v: string) => void;
  onCreate?: () => void;
};

export default function DocumentsToolbar({
  search,
  setSearch,
  onCreate,
}: Props) {
  return (
    <div style={styles.toolbar}>
      <input
        placeholder="Buscar documento…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {onCreate && (
        <button onClick={onCreate} style={styles.create}>
          + Subir documento
        </button>
      )}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  toolbar: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  search: {
    padding: 8,
    width: 260,
    borderRadius: 6,
    border: "1px solid #ccc",
  },
  create: {
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: 6,
    cursor: "pointer",
  },
};
