"use client";

import { ReactNode } from "react";

type Props = {
  title?: string;
  onClose: () => void;
  children: ReactNode;
};

export default function Modal({ title, onClose, children }: Props) {
  return (
    <div style={overlay}>
      <div style={modal}>
        <div style={header}>
          {title && <h3 style={{ margin: 0 }}>{title}</h3>}
          <button onClick={onClose} style={closeBtn}>✕</button>
        </div>

        <div>{children}</div>
      </div>
    </div>
  );
}

/* estilos */
const overlay: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const modal: React.CSSProperties = {
  background: "#fff",
  width: "100%",
  maxWidth: 520,
  borderRadius: 10,
  padding: 16,
};

const header: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 12,
};

const closeBtn: React.CSSProperties = {
  border: "none",
  background: "transparent",
  fontSize: 18,
  cursor: "pointer",
};
