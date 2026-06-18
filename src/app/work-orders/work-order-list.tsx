"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";
import { Plus, LayoutGrid, List } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { WorkOrderStatus, WorkOrderType } from "@/generated/prisma";

const STATUS_LABELS: Record<WorkOrderStatus, string> = { pending: "รอซ่อม", in_progress: "กำลังซ่อม", done: "เสร็จแล้ว" };
const STATUS_VARIANT: Record<WorkOrderStatus, "yellow" | "blue" | "green"> = { pending: "yellow", in_progress: "blue", done: "green" };

interface WorkOrder {
  id: string;
  type: WorkOrderType;
  status: WorkOrderStatus;
  description: string;
  garage: string | null;
  cost: number | null;
  createdAt: Date;
  completedAt: Date | null;
  vehicle: { plateNumber: string; brand: string; model: string };
  createdBy: { name: string };
}

export function WorkOrderList({ workOrders, role, view }: { workOrders: WorkOrder[]; role: string; view: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`${pathname}?${params.toString()}`);
  }

  const canCreate = role === "admin" || role === "maintenance";
  const isKanban = view === "kanban";

  const pending = workOrders.filter((w) => w.status === "pending");
  const inProgress = workOrders.filter((w) => w.status === "in_progress");
  const done = workOrders.filter((w) => w.status === "done");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <select
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          value={searchParams.get("status") ?? ""}
          onChange={(e) => updateParam("status", e.target.value)}
        >
          <option value="">สถานะทั้งหมด</option>
          <option value="pending">รอซ่อม</option>
          <option value="in_progress">กำลังซ่อม</option>
          <option value="done">เสร็จแล้ว</option>
        </select>
        <select
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          value={searchParams.get("type") ?? ""}
          onChange={(e) => updateParam("type", e.target.value)}
        >
          <option value="">ประเภททั้งหมด</option>
          <option value="PM">PM</option>
          <option value="repair">ซ่อมแซม</option>
        </select>

        <div className="ml-auto flex items-center gap-2">
          <button onClick={() => updateParam("view", "table")} className={`p-2 rounded-lg ${!isKanban ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:bg-gray-100"}`}>
            <List className="h-4 w-4" />
          </button>
          <button onClick={() => updateParam("view", "kanban")} className={`p-2 rounded-lg ${isKanban ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:bg-gray-100"}`}>
            <LayoutGrid className="h-4 w-4" />
          </button>
          {canCreate && (
            <Link href="/work-orders/new">
              <Button><Plus className="h-4 w-4" />สร้างงานซ่อม</Button>
            </Link>
          )}
        </div>
      </div>

      {isKanban ? (
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "รอซ่อม", items: pending, color: "border-yellow-400" },
            { label: "กำลังซ่อม", items: inProgress, color: "border-blue-400" },
            { label: "เสร็จแล้ว", items: done, color: "border-green-400" },
          ].map((col) => (
            <div key={col.label} className={`rounded-xl border-t-4 bg-gray-50 ${col.color} p-3`}>
              <h3 className="mb-3 text-sm font-semibold text-gray-700">{col.label} ({col.items.length})</h3>
              <div className="space-y-2">
                {col.items.map((wo) => (
                  <Link key={wo.id} href={`/work-orders/${wo.id}`}>
                    <Card className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardContent className="p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-gray-900">{wo.vehicle.plateNumber}</span>
                          <Badge variant={wo.type === "PM" ? "blue" : "gray"}>{wo.type}</Badge>
                        </div>
                        <p className="text-xs text-gray-600 line-clamp-2">{wo.description}</p>
                        <p className="text-xs text-gray-400 mt-2">{formatDate(wo.createdAt)}</p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
                {col.items.length === 0 && (
                  <p className="text-xs text-center text-gray-400 py-4">ไม่มีงาน</p>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Card>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {["รถ", "ประเภท", "รายละเอียด", "อู่ซ่อม", "ค่าใช้จ่าย", "วันที่สร้าง", "สถานะ", ""].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {workOrders.length === 0 && (
                  <tr><td colSpan={8} className="py-10 text-center text-sm text-gray-400">ไม่พบงานซ่อม</td></tr>
                )}
                {workOrders.map((wo) => (
                  <tr key={wo.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <p className="text-sm font-medium text-gray-900">{wo.vehicle.plateNumber}</p>
                      <p className="text-xs text-gray-500">{wo.vehicle.brand} {wo.vehicle.model}</p>
                    </td>
                    <td className="px-4 py-3"><Badge variant={wo.type === "PM" ? "blue" : "gray"}>{wo.type}</Badge></td>
                    <td className="px-4 py-3 text-sm text-gray-700 max-w-xs truncate">{wo.description}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{wo.garage ?? "-"}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{wo.cost ? formatCurrency(wo.cost) : "-"}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{formatDate(wo.createdAt)}</td>
                    <td className="px-4 py-3"><Badge variant={STATUS_VARIANT[wo.status]}>{STATUS_LABELS[wo.status]}</Badge></td>
                    <td className="px-4 py-3 text-right">
                      <Link href={`/work-orders/${wo.id}`} className="text-sm text-blue-600 hover:underline">รายละเอียด</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}

