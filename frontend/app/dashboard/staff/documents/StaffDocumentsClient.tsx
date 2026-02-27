"use client";

import DocumentList from "@/components/documents/DocumentList";

type Props = {
  mode: "active" | "mine";
};

export default function StaffDocumentsClient({ mode }: Props) {
  return <DocumentList role="STAFF" mode={mode} />;
}
