export type Document = {
  id: number;
  title: string;
  filename: string;
  mimeType: string;
  size: number;
  storagePath: string;
  isActive: boolean;
  createdAt: string;
  deletedAt: string | null; // 🔥 CLAVE
  Category?: {
    id: number;
    name: string;
  }[];
};
