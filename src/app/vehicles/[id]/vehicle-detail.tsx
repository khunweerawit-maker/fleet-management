"use client";

import { useState } from "react";
import Link from "next/link";
import { Edit, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { formatCurrency, formatDate, formatNumber } from "@/lib/utils";
import type { VehicleStatus, WorkOrderStatus, DocumentType } from "@/generated/prisma";

const STATUS_LABELS: Record<VehicleStatus, string> = { active: "พร้อมใช้", in_repair: "กำลังซ่อม", parked: "จอดพัก", sold: "ขายแล้ว" };
const STATUS_VARIANT: Record<VehicleStatus, "green" | "yellow" | "gray"> = { active: "green", in_repair: "yellow", parked: "gray", sold: "gray" };
const WO_STATUS_LABELS: Record<WorkOrderStatus, string> = { pending: "รอซ่อม", in_progress: "กำลังซ่อม", done: "เสร็จแล้ว" };
const WO_STATUS_VARIANT: Record<WorkOrderStatus, "yellow" | "blue" | "green"> = { pending: "yellow", in_progress: "blue", done: "green" };
const DOC_LABELS: Record<DocumentType, string> = { insurance: "ประกันภัย", tax: "ภาษีรถ", act: "พรบ.", other: "อื่นๆ" };

export function VehicleDetail({ vehicle, role }: { vehicle: any; role: string }) {
  const [tab, setTab] = useState<"info" | "maintenance" | "fuel" | "issues">("info");

  const tabs = [
    { key: "info", label: "ข้อมูลทั่วไป" },
    { key: "maintenance", label: "ประวัติซ่อม" },
    { key: "fuel", label: "ประวัติน้ำมัน" },
    { key: "issues", label: "รายงานปัญหา" },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <Card>
        <CardContent className="flex items-center justify-between py-5">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h2 className="text-2xl font-bold text-gray-900">{vehicle.plateNumber}</h2>
              <Badge variant={STATUS_VARIANT[vehicle.status as VehicleStatus]}>{STATUS_LABELS[vehicle.status as VehicleStatus]}</Badge>
            </div>
            <p className="text-gray-600">{vehicle.brand} {vehicle.model} · ปี {vehicle.year} · {vehicle.vehicleType}</p>
            <p className="text-sm text-gray-500 mt-1">ไมล์ปัจจุบัน: {formatNumber(vehicle.currentMileage)} กม. · คนขับ: {vehicle.driver?.name ?? "ไม่ระบุ"}</p>
          </div>
          {(role === "admin") && (
            <Link href={`/vehicles/${vehicle.id}/edit`}>
              <Button variant="secondary"><Edit className="h-4 w-4" />แก้ไข</Button>
            </Link>
          )}
        </CardContent>
      </Card>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-6">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`py-3 text-sm font-medium border-b-2 transition-colors ${tab === t.key ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {tab === "info" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>ข้อมูลรถ</CardTitle></CardHeader>
            <CardContent>
              <dl className="space-y-3">
                {[
                  ["ทะเบียน", vehicle.plateNumber],
                  ["ยี่ห้อ", vehicle.brand],
                  ["รุ่น", vehicle.model],
                  ["ปีรถ", vehicle.year],
                  ["ประเภท", vehicle.vehicleType],
                  ["สาขา", vehicle.branch ?? "-"],
                  ["วันจดทะเบียน", formatDate(vehicle.registeredDate)],
                  ["แหล่งข้อมูลไมล์", vehicle.mileageSource === "manual" ? "กรอกมือ" : "GPS"],
                ].map(([k, v]) => (
                  <div key={k as string} className="flex justify-between">
                    <dt className="text-sm text-gray-500">{k}</dt>
                    <dd className="text-sm font-medium text-gray-900">{v}</dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>เอกสารรถ</CardTitle></CardHeader>
            <CardContent className="p-0">
              {vehicle.documents.length === 0 ? (
                <p className="px-6 py-8 text-center text-sm text-gray-400">ไม่มีเอกสาร</p>
              ) : (
                <ul className="divide-y divide-gray-100">
                  {vehicle.documents.map((doc: any) => {
                    const expired = new Date(doc.expiryDate) < new Date();
                    const soon = !expired && new Date(doc.expiryDate) < new Date(Date.now() + 30 * 86400000);
                    return (
                      <li key={doc.id} className="flex items-center justify-between px-6 py-3">
                        <span className="text-sm text-gray-700">{DOC_LABELS[doc.type as DocumentType]}</span>
                        <Badge variant={expired ? "red" : soon ? "yellow" : "green"}>
                          {formatDate(doc.expiryDate)}
                        </Badge>
                      </li>
                    );
                  })}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {tab === "maintenance" && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>ประวัติการซ่อมบำรุง</CardTitle>
            {(role === "admin" || role === "maintenance") && (
              <Link href={`/work-orders/new?vehicleId=${vehicle.id}`}>
                <Button size="sm"><Plus className="h-3 w-3" />เพิ่มงานซ่อม</Button>
              </Link>
            )}
          </CardHeader>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {["วันที่", "ประเภท", "รายละเอียด", "อู่", "ค่าใช้จ่าย", "ไมล์", "สถานะ"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {vehicle.workOrders.map((wo: any) => (
                  <tr key={wo.id}>
                    <td className="px-4 py-3 text-sm text-gray-600">{formatDate(wo.createdAt)}</td>
                    <td className="px-4 py-3 text-sm"><Badge variant="blue">{wo.type}</Badge></td>
                    <td className="px-4 py-3 text-sm text-gray-700 max-w-xs truncate">{wo.description}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{wo.garage ?? "-"}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{wo.cost ? formatCurrency(wo.cost) : "-"}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{wo.mileageAtService ? formatNumber(wo.mileageAtService) : "-"}</td>
                    <td className="px-4 py-3">
                      <Badge variant={WO_STATUS_VARIANT[wo.status as WorkOrderStatus]}>{WO_STATUS_LABELS[wo.status as WorkOrderStatus]}</Badge>
                    </td>
                  </tr>
                ))}
                {vehicle.workOrders.length === 0 && (
                  <tr><td colSpan={7} className="py-8 text-center text-sm text-gray-400">ไม่มีประวัติการซ่อม</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === "fuel" && (
        <Card>
          <CardHeader><CardTitle>ประวัติเติมน้ำมัน</CardTitle></CardHeader>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {["วันที่", "ปริมาณ (ลิตร)", "มูลค่า", "ไมล์ที่เติม", "ปั๊ม"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {vehicle.fuelRecords.map((fr: any) => (
                  <tr key={fr.id}>
                    <td className="px-4 py-3 text-sm text-gray-600">{formatDate(fr.date)}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{fr.liters.toFixed(2)}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{formatCurrency(fr.amount)}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{formatNumber(fr.mileageAtFill)} กม.</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{fr.station ?? "-"}</td>
                  </tr>
                ))}
                {vehicle.fuelRecords.length === 0 && (
                  <tr><td colSpan={5} className="py-8 text-center text-sm text-gray-400">ไม่มีประวัติเติมน้ำมัน</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === "issues" && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>รายงานปัญหา</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {vehicle.issueReports.length === 0 ? (
              <p className="px-6 py-8 text-center text-sm text-gray-400">ไม่มีรายงานปัญหา</p>
            ) : (
              <ul className="divide-y divide-gray-100">
                {vehicle.issueReports.map((ir: any) => (
                  <li key={ir.id} className="px-6 py-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-gray-800">{ir.description}</p>
                        <p className="text-xs text-gray-500 mt-1">โดย {ir.reportedBy.name} · {formatDate(ir.createdAt)}</p>
                      </div>
                      <Badge variant={ir.status === "resolved" ? "green" : ir.status === "in_progress" ? "yellow" : "gray"}>
                        {ir.status === "open" ? "เปิด" : ir.status === "in_progress" ? "กำลังดำเนินการ" : "แก้ไขแล้ว"}
                      </Badge>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
