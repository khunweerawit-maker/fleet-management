"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  LayoutDashboard, Car, Wrench, Fuel, Bell, BarChart2, Users, Settings, LogOut, ClipboardList,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Role } from "@/generated/prisma";

const allNavItems = [
  { href: "/dashboard", label: "แดชบอร์ด", icon: LayoutDashboard, roles: ["admin","maintenance","manager","driver"] as Role[] },
  { href: "/vehicles", label: "ข้อมูลรถ", icon: Car, roles: ["admin","maintenance","manager","driver"] as Role[] },
  { href: "/work-orders", label: "งานซ่อม", icon: Wrench, roles: ["admin","maintenance","manager"] as Role[] },
  { href: "/fuel", label: "บันทึกน้ำมัน", icon: Fuel, roles: ["admin","maintenance","manager"] as Role[] },
  { href: "/notifications", label: "การแจ้งเตือน", icon: Bell, roles: ["admin","maintenance","manager","driver"] as Role[] },
  { href: "/reports", label: "รายงาน", icon: BarChart2, roles: ["admin","manager"] as Role[] },
  { href: "/admin/users", label: "จัดการผู้ใช้", icon: Users, roles: ["admin"] as Role[] },
  { href: "/admin/settings", label: "ตั้งค่าระบบ", icon: Settings, roles: ["admin"] as Role[] },
];

export function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const role = session?.user?.role as Role | undefined;

  const navItems = allNavItems.filter((item) => role && item.roles.includes(role));

  return (
    <aside className="flex h-full w-64 flex-col border-r border-gray-200 bg-white">
      <div className="flex h-16 items-center border-b border-gray-200 px-6">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-6 w-6 text-blue-600" />
          <span className="text-lg font-bold text-gray-900">FleetMS</span>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  )}
                >
                  <item.icon className={cn("h-4 w-4", active ? "text-blue-600" : "text-gray-400")} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-gray-200 p-4">
        <div className="mb-3 px-3">
          <p className="text-xs font-medium text-gray-900 truncate">{session?.user?.name}</p>
          <p className="text-xs text-gray-500 truncate">{session?.user?.email}</p>
          <p className="text-xs text-blue-600 font-medium mt-0.5">{roleLabel(role)}</p>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900"
        >
          <LogOut className="h-4 w-4 text-gray-400" />
          ออกจากระบบ
        </button>
      </div>
    </aside>
  );
}

function roleLabel(role?: Role) {
  const labels: Record<Role, string> = {
    admin: "ผู้ดูแลระบบ",
    maintenance: "ฝ่ายซ่อมบำรุง",
    manager: "ผู้จัดการ",
    driver: "คนขับ",
  };
  return role ? labels[role] : "";
}

