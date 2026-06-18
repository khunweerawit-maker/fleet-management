"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface Vehicle { id: string; plateNumber: string; brand: string; model: string; }

export function WorkOrderForm({ vehicles, workOrder, defaultVehicleId }: {
  vehicles: Vehicle[];
  workOrder?: any;
  defaultVehicleId?: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries());

    const url = workOrder ? `/api/work-orders/${workOrder.id}` : "/api/work-orders";
    const method = workOrder ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    setLoading(false);
    if (res.ok) {
      router.push("/work-orders");
      router.refresh();
    } else {
      const json = await res.json().catch(() => ({}));
      setError(json.message ?? "เกิดข้อผิดพลาด");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Card className="max-w-2xl">
        <CardHeader><CardTitle>{workOrder ? "แก้ไขงานซ่อม" : "สร้างงานซ่อมใหม่"}</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <Select label="รถ *" name="vehicleId" defaultValue={workOrder?.vehicleId ?? defaultVehicleId ?? ""} required>
            <option value="">เลือกรถ</option>
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>{v.plateNumber} — {v.brand} {v.model}</option>
            ))}
          </Select>

          <div className="grid grid-cols-2 gap-4">
            <Select label="ประเภทงาน *" name="type" defaultValue={workOrder?.type ?? "repair"} required>
              <option value="PM">Preventive Maintenance (PM)</option>
              <option value="repair">ซ่อมแซม (Repair)</option>
            </Select>
            <Select label="สถานะ *" name="status" defaultValue={workOrder?.status ?? "pending"} required>
              <option value="pending">รอซ่อม</option>
              <option value="in_progress">กำลังซ่อม</option>
              <option value="done">เสร็จแล้ว</option>
            </Select>
          </div>

          <Textarea label="รายละเอียดงาน *" name="description" defaultValue={workOrder?.description} rows={3} required />

          <div className="grid grid-cols-2 gap-4">
            <Input label="อู่ซ่อม / ช่าง" name="garage" defaultValue={workOrder?.garage ?? ""} />
            <Input label="ค่าใช้จ่าย (บาท)" name="cost" type="number" defaultValue={workOrder?.cost ?? ""} min={0} step="0.01" />
            <Input label="ไมล์ที่เข้าซ่อม" name="mileageAtService" type="number" defaultValue={workOrder?.mileageAtService ?? ""} min={0} />
          </div>

          {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}

          <div className="flex gap-3 pt-2">
            <Button type="submit" disabled={loading}>{loading ? "กำลังบันทึก..." : "บันทึก"}</Button>
            <Button type="button" variant="secondary" onClick={() => router.back()}>ยกเลิก</Button>
          </div>
        </CardContent>
      </Card>
    </form>
  );
}
