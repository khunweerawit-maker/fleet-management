"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatNumber } from "@/lib/utils";
import type { VehicleStatus } from "@/generated/prisma";

const STATUS_LABELS: Record<VehicleStatus, string> = {
  active: "พร้อมใช้",
  in_repair: "กำลังซ่อม",
  parked: "จอดพัก",
  sold: "ขายแล้ว",
};
const STATUS_VARIANT: Record<VehicleStatus, "green" | "yellow" | "red" | "gray"> = {
  active: "green",
  in_repair: "yellow",
  parked: "gray",
  sold: "gray",
};

interface Vehicle {
  id: string;
  plateNumber: string;
  brand: string;
  model: string;
  year: number;
  vehicleType: string;
  status: VehicleStatus;
  currentMileage: number;
  branch: string | null;
  driver: { name: string } | null;
}

export function VehicleList({ vehicles, vehicleTypes, role }: {
  vehicles: Vehicle[];
  vehicleTypes: string[];
  role: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            className="w-full rounded-lg border border-gray-300 py-2 pl-9 pr-3 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            placeholder="ค้นหาทะเบียน, ยี่ห้อ, รุ่น..."
            defaultValue={searchParams.get("q") ?? ""}
            onChange={(e) => updateFilter("q", e.target.value)}
          />
        </div>
        <select
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          value={searchParams.get("status") ?? ""}
          onChange={(e) => updateFilter("status", e.target.value)}
        >
          <option value="">สถานะทั้งหมด</option>
          {(["active", "in_repair", "parked", "sold"] as VehicleStatus[]).map((s) => (
            <option key={s} value={s}>{STATUS_LABELS[s]}</option>
          ))}
        </select>
        <select
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          value={searchParams.get("type") ?? ""}
          onChange={(e) => updateFilter("type", e.target.value)}
        >
          <option value="">ประเภทรถทั้งหมด</option>
          {vehicleTypes.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        {(role === "admin") && (
          <Link href="/vehicles/new" className="ml-auto">
            <Button><Plus className="h-4 w-4" />เพิ่มรถ</Button>
          </Link>
        )}
      </div>

      {/* Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {["ทะเบียน", "ยี่ห้อ / รุ่น", "ปี", "ประเภท", "ไมล์ปัจจุบัน", "คนขับ", "สาขา", "สถานะ", ""].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {vehicles.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-4 py-10 text-center text-sm text-gray-400">ไม่พบข้อมูลรถ</td>
                </tr>
              )}
              {vehicles.map((v) => (
                <tr key={v.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{v.plateNumber}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{v.brand} {v.model}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{v.year}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{v.vehicleType}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{formatNumber(v.currentMileage)} กม.</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{v.driver?.name ?? "-"}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{v.branch ?? "-"}</td>
                  <td className="px-4 py-3">
                    <Badge variant={STATUS_VARIANT[v.status]}>{STATUS_LABELS[v.status]}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/vehicles/${v.id}`} className="text-sm text-blue-600 hover:underline">รายละเอียด</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

