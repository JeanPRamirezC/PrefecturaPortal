import UploadDocumentForm from "@/components/documents/UploadDocumentForm";
import DocumentsClient from "./DocumentsClient";

export default function AdminDocumentsPage() {
  return (
    <>
      <UploadDocumentForm />
      <DocumentsClient />
    </>
  );
}
