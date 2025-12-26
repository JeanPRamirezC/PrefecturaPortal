"use client";

import { useEffect, useState } from "react";
import { getSignedViewUrl } from "@/lib/storage";

type Props = {
  storagePath: string;
  onClose: () => void;
};

export default function PdfModal({ storagePath, onClose }: Props) {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    async function loadUrl() {
      const signedUrl = await getSignedViewUrl(storagePath);
      setUrl(signedUrl);
    }

    loadUrl();
  }, [storagePath]);

  if (!url) return null;

  return (
    <div style={overlay}>
      <div style={modal}>
        <button onClick={onClose} style={closeBtn}>✕</button>

        <iframe
          src={url}
          style={{
            width: "100%",
            height: "100%",
            border: "none",
          }}
        />
      </div>
    </div>
  );
}

/* estilos */
const overlay: React.CSSProperties = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.7)",
  zIndex: 1000,
};

const modal: React.CSSProperties = {
  position: "absolute",
  inset: "3%",
  background: "#fff",
  borderRadius: 8,
  overflow: "hidden",
};

const closeBtn: React.CSSProperties = {
  position: "absolute",
  top: 10,
  right: 14,
  fontSize: 18,
  background: "transparent",
  border: "none",
  cursor: "pointer",
  zIndex: 10,
};
