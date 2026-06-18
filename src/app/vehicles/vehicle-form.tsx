"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const VEHICLE_TYPES = ["รถเก๋ง", "รถกระบะ", "รถตู้", "รถบรรทุก", "รถ SUV", "รถมอเตอร์ไซค์", "อื่นๆ"];

export function VehicleForm({ vehicle, drivers }: {
  vehicle?: any;
  drivers: { id: string; name: string }[];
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

    const url = vehicle ? `/api/vehicles/${vehicle.id}` : "/api/vehicles";
    const method = vehicle ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        year: Number(data.year),
        currentMileage: Number(data.currentMileage),
        driverId: data.driverId || null,
      }),
    });

    setLoading(false);
    if (res.ok) {
      const json = await res.json();
      router.push(`/vehicles/${json.id}`);
    } else {
      const json = await res.json().catch(() => ({}));
      setError(json.message ?? "เกิดข้อผิดพลาด");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Card className="max-w-2xl">
        <CardHeader><CardTitle>{vehicle ? "แก้ไขข้อมูลรถ" : "เพิ่มรถใหม่"}</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="ทะเบียนรถ *" name="plateNumber" defaultValue={vehicle?.plateNumber} required />
            <Input label="ยี่ห้อ *" name="brand" defaultValue={vehicle?.brand} required />
            <Input label="รุ่น *" name="model" defaultValue={vehicle?.model} required />
            <Input label="ปีรถ *" name="year" type="number" defaultValue={vehicle?.year} required min={1990} max={2030} />
            <Select label="ประเภทรถ *" name="vehicleType" defaultValue={vehicle?.vehicleType} required>
              <option value="">เลือกประเภท</option>
              {VEHICLE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </Select>
            <Select label="สถานะ *" name="status" defaultValue={vehicle?.status ?? "active"} required>
              <option value="active">พร้อมใช้</option>
              <option value="in_repair">กำลังซ่อม</option>
              <option value="parked">จอดพัก</option>
              <option value="sold">ขายแล้ว</option>
            </Select>
            <Input label="ไมล์ปัจจุบัน" name="currentMileage" type="number" defaultValue={vehicle?.currentMileage ?? 0} min={0} />
            <Input label="วันจดทะเบียน *" name="registeredDate" type="date"
              defaultValue={vehicle?.registeredDate ? new Date(vehicle.registeredDate).toISOString().split("T")[0] : ""}
              required />
            <Input label="สาขา" name="branch" defaultValue={vehicle?.branch ?? ""} />
            <Select label="คนขับ" name="driverId" defaultValue={vehicle?.driverId ?? ""}>
              <option value="">ไม่ระบุ</option>
              {drivers.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </Select>
            <Input label="URL รูปรถ" name="photoUrl" defaultValue={vehicle?.photoUrl ?? ""} />
            <Select label="แหล่งข้อมูลไมล์" name="mileageSource" defaultValue={vehicle?.mileageSource ?? "manual"}>
              <option value="manual">กรอกมือ</option>
              <option value="gps">GPS (เชื่อมต่อภายนอก)</option>
            </Select>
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
