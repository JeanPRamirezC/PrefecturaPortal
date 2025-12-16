type Role = "ADMIN" | "STAFF" | "VIEWER";

interface RoleGuardProps {
  role: Role | null;
  allow: Role[];
  children: React.ReactNode;
}

export function RoleGuard({ role, allow, children }: RoleGuardProps) {
  if (!role) return null;
  if (!allow.includes(role)) return null;
  return <>{children}</>;
}
