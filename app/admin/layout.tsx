"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  // Don't show nav on login page
  if (pathname === "/admin") {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    document.cookie = "admin_session=; path=/; max-age=0";
    router.push("/admin");
  };

  return (
    <div style={{ backgroundColor: "#0E0C08", minHeight: "100vh" }}>
      <nav
        className="border-b px-4 py-3 flex items-center justify-between"
        style={{ borderColor: "#2E2C28", backgroundColor: "#1A1916" }}
      >
        <div className="flex items-center gap-1">
          <Link
            href="/admin/curriculo"
            className="px-4 py-2 rounded-[8px] text-sm font-medium transition-colors"
            style={{
              backgroundColor: pathname === "/admin/curriculo" ? "#2E2C28" : "transparent",
              color: pathname === "/admin/curriculo" ? "#F5F0E8" : "#9A9488",
            }}
          >
            Currículo
          </Link>
          <Link
            href="/admin/feedback"
            className="px-4 py-2 rounded-[8px] text-sm font-medium transition-colors"
            style={{
              backgroundColor: pathname === "/admin/feedback" ? "#2E2C28" : "transparent",
              color: pathname === "/admin/feedback" ? "#F5F0E8" : "#9A9488",
            }}
          >
            Feedback 360
          </Link>
        </div>

        <button
          onClick={handleLogout}
          className="px-3 py-1.5 rounded-[8px] text-xs font-medium transition-opacity"
          style={{ color: "#9A9488", border: "1px solid #2E2C28" }}
        >
          Sair
        </button>
      </nav>

      <div>{children}</div>
    </div>
  );
}
