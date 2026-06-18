"use client";

import { useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import { Bell, CheckCheck } from "lucide-react";
import type { AlertType, AlertSeverity } from "@/generated/prisma";

const SEVERITY_VARIANT: Record<AlertSeverity, "green" | "yellow" | "red"> = { green: "green", yellow: "yellow", red: "red" };
const SEVERITY_LABELS: Record<AlertSeverity, string> = { green: "ปกติ", yellow: "ใกล้ถึงกำหนด", red: "เกินกำหนด/ด่วน" };
const TYPE_LABELS: Record<AlertType, string> = { pm_due: "ครบรอบ PM", document_expiry: "เอกสารหมดอายุ", repair_overdue: "ซ่อมเกินกำหนด" };

export function NotificationCenter({ alerts }: { alerts: any[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [markingAll, setMarkingAll] = useState(false);

  const unread = alerts.filter((a) => !a.isRead).length;

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`${pathname}?${params.toString()}`);
  }

  async function markRead(id: string) {
    await fetch("/api/alerts", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    router.refresh();
  }

  async function markAllRead() {
    setMarkingAll(true);
    await fetch("/api/alerts", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ markAllRead: true }) });
    setMarkingAll(false);
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <select
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          value={searchParams.get("severity") ?? ""}
          onChange={(e) => updateFilter("severity", e.target.value)}
        >
          <option value="">ระดับทั้งหมด</option>
          <option value="red">เกินกำหนด/ด่วน</option>
          <option value="yellow">ใกล้ถึงกำหนด</option>
          <option value="green">ปกติ</option>
        </select>
        <select
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          value={searchParams.get("type") ?? ""}
          onChange={(e) => updateFilter("type", e.target.value)}
        >
          <option value="">ประเภททั้งหมด</option>
          <option value="pm_due">ครบรอบ PM</option>
          <option value="document_expiry">เอกสารหมดอายุ</option>
          <option value="repair_overdue">ซ่อมเกินกำหนด</option>
        </select>
        <select
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          value={searchParams.get("isRead") ?? ""}
          onChange={(e) => updateFilter("isRead", e.target.value)}
        >
          <option value="">ทั้งหมด</option>
          <option value="false">ยังไม่อ่าน</option>
          <option value="true">อ่านแล้ว</option>
        </select>

        <div className="ml-auto flex items-center gap-3">
          {unread > 0 && (
            <span className="text-sm text-gray-600">ยังไม่อ่าน {unread} รายการ</span>
          )}
          {unread > 0 && (
            <Button variant="secondary" size="sm" onClick={markAllRead} disabled={markingAll}>
              <CheckCheck className="h-4 w-4" />อ่านทั้งหมด
            </Button>
          )}
        </div>
      </div>

      <Card>
        {alerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <Bell className="h-10 w-10 mb-3 opacity-30" />
            <p className="text-sm">ไม่มีการแจ้งเตือน</p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {alerts.map((alert) => (
              <li key={alert.id} className={`flex items-start gap-4 px-6 py-4 ${!alert.isRead ? "bg-blue-50/30" : ""}`}>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant={SEVERITY_VARIANT[alert.severity as AlertSeverity]}>{SEVERITY_LABELS[alert.severity as AlertSeverity]}</Badge>
                    <Badge variant="gray">{TYPE_LABELS[alert.type as AlertType]}</Badge>
                    {!alert.isRead && <span className="h-2 w-2 rounded-full bg-blue-500" />}
                  </div>
                  <p className="text-sm text-gray-800">{alert.message}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <Link href={`/vehicles/${alert.vehicle.id}`} className="text-xs text-blue-600 hover:underline">
                      {alert.vehicle.plateNumber} — {alert.vehicle.brand} {alert.vehicle.model}
                    </Link>
                    <span className="text-xs text-gray-400">{formatDate(alert.createdAt)}</span>
                  </div>
                </div>
                {!alert.isRead && (
                  <button
                    onClick={() => markRead(alert.id)}
                    className="text-xs text-gray-400 hover:text-gray-600 whitespace-nowrap"
                  >
                    ทำเครื่องหมายอ่านแล้ว
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

