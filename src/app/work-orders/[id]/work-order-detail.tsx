"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { WorkOrderForm } from "../work-order-form";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { WorkOrderStatus, WorkOrderType } from "@/generated/prisma";

const STATUS_LABELS: Record<WorkOrderStatus, string> = { pending: "รอซ่อม", in_progress: "กำลังซ่อม", done: "เสร็จแล้ว" };
const STATUS_VARIANT: Record<WorkOrderStatus, "yellow" | "blue" | "green"> = { pending: "yellow", in_progress: "blue", done: "green" };

export function WorkOrderDetail({ workOrder, vehicles, role }: { workOrder: any; vehicles: any[]; role: string }) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const canEdit = role === "admin" || role === "maintenance";

  async function quickStatus(status: WorkOrderStatus) {
    await fetch(`/api/work-orders/${workOrder.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...workOrder, status }),
    });
    router.refresh();
  }

  if (editing) {
    return (
      <div>
        <button onClick={() => setEditing(false)} className="mb-4 text-sm text-blue-600 hover:underline">← กลับ</button>
        <WorkOrderForm workOrder={workOrder} vehicles={vehicles} />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <CardTitle>งานซ่อม — {workOrder.vehicle.plateNumber}</CardTitle>
              <Badge variant={STATUS_VARIANT[workOrder.status as WorkOrderStatus]}>{STATUS_LABELS[workOrder.status as WorkOrderStatus]}</Badge>
              <Badge variant={workOrder.type === "PM" ? "blue" : "gray"}>{workOrder.type}</Badge>
            </div>
            <p className="text-sm text-gray-500">{workOrder.vehicle.brand} {workOrder.vehicle.model}</p>
          </div>
          {canEdit && (
            <Button variant="secondary" onClick={() => setEditing(true)}>แก้ไข</Button>
          )}
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-2 gap-4">
            {[
              ["รายละเอียด", workOrder.description],
              ["อู่ซ่อม / ช่าง", workOrder.garage ?? "-"],
              ["ค่าใช้จ่าย", workOrder.cost ? formatCurrency(workOrder.cost) : "-"],
              ["ไมล์ที่เข้าซ่อม", workOrder.mileageAtService ? `${workOrder.mileageAtService.toLocaleString()} กม.` : "-"],
              ["วันที่สร้าง", formatDate(workOrder.createdAt)],
              ["วันที่เสร็จ", workOrder.completedAt ? formatDate(workOrder.completedAt) : "-"],
              ["สร้างโดย", workOrder.createdBy.name],
            ].map(([k, v]) => (
              <div key={k as string}>
                <dt className="text-xs text-gray-500">{k}</dt>
                <dd className="text-sm font-medium text-gray-900 mt-0.5">{v}</dd>
              </div>
            ))}
          </dl>

          {canEdit && workOrder.status !== "done" && (
            <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
              {workOrder.status === "pending" && (
                <Button onClick={() => quickStatus("in_progress")}>เริ่มซ่อม</Button>
              )}
              {workOrder.status === "in_progress" && (
                <Button onClick={() => quickStatus("done")}>ปิดงานซ่อม</Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Link href={`/vehicles/${workOrder.vehicleId}`} className="text-sm text-blue-600 hover:underline">
          ดูข้อมูลรถ →
        </Link>
        <Link href="/work-orders" className="text-sm text-gray-500 hover:underline">
          ← กลับรายการงานซ่อม
        </Link>
      </div>
    </div>
  );
}
