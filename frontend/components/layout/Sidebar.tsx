"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "@/components/LogoutButton";

type LinkItem = {
  href: string;
  label: string;
  icon: string;
};

type Props = {
  role: "ADMIN" | "STAFF" | "VIEWER";
  links: LinkItem[];
};

export default function Sidebar({ role, links }: Props) {
  const pathname = usePathname();

  return (
    <aside style={styles.sidebar}>
      <div>
        <h2 style={styles.title}>Prefectura Portal</h2>
        <p style={styles.role}>{role}</p>

        <nav style={styles.nav}>
          {links.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  ...styles.link,
                  ...(active ? styles.activeLink : {}),
                }}
              >
                <span>{link.icon}</span>
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* 🔥 LOGOUT SIEMPRE ABAJO */}
      <LogoutButton />
    </aside>
  );
}

const styles: Record<string, React.CSSProperties> = {
  sidebar: {
    width: 260,
    height: "100vh",
    background: "#0f172a",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "20px 16px",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  role: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 24,
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  link: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 12px",
    borderRadius: 6,
    textDecoration: "none",
    color: "#e5e7eb",
    fontSize: 14,
  },
  activeLink: {
    background: "#2563eb",
    color: "#fff",
  },
};
