// frontend/types/document.ts

export type Document = {
  id: number;
  title: string;
  filename: string;
  mimeType: string;
  size: number;
  storagePath: string;
  isActive: boolean;
  createdAt: string;
  deletedAt: string | null;
  uploadedById: string | null;

  category?: { id: number; name: string } | null;
};
