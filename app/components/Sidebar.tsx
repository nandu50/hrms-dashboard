"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: "📊" },
  { label: "Employees", href: "/employees", icon: "👥" },
  { label: "Attendance", href: "/attendance", icon: "📅" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <div className="w-64 min-h-screen bg-blue-700 text-white flex flex-col">

      {/* Logo */}
      <div className="p-6 border-b border-blue-600">
        <h1 className="text-2xl font-bold">HRMS</h1>
        <p className="text-blue-200 text-sm mt-1">Admin Panel</p>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition text-sm font-medium
              ${pathname === item.href
                ? "bg-white text-blue-700"
                : "hover:bg-blue-600 text-white"
              }`}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-blue-600">
        <button
          onClick={handleLogout}
          className="w-full px-4 py-2 text-sm bg-blue-800 hover:bg-blue-900 rounded-lg transition"
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );
}