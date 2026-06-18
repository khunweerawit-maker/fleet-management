"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { Download } from "lucide-react";

export function ReportsPage({ workOrders, fuelRecords, vehicles, month }: {
  workOrders: any[];
  fuelRecords: any[];
  vehicles: any[];
  month: string;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const totalRepair = workOrders.reduce((s, wo) => s + (wo.cost ?? 0), 0);
  const totalFuel = fuelRecords.reduce((s, fr) => s + fr.amount, 0);
  const totalCost = totalRepair + totalFuel;

  // Group by vehicle
  const byVehicle = vehicles.map((v) => {
    const repair = workOrders.filter((w) => w.vehicleId === v.id).reduce((s, w) => s + (w.cost ?? 0), 0);
    const fuel = fuelRecords.filter((f) => f.vehicleId === v.id).reduce((s, f) => s + f.amount, 0);
    return { ...v, repair, fuel, total: repair + fuel };
  }).filter((v) => v.total > 0).sort((a, b) => b.total - a.total);

  // Group by vehicle type
  const typeSet = new Set<string>([...workOrders.map((w) => w.vehicle.vehicleType), ...fuelRecords.map((f) => f.vehicle.vehicleType)]);
  const byType = Array.from(typeSet).map((type) => {
    const repair = workOrders.filter((w) => w.vehicle.vehicleType === type).reduce((s, w) => s + (w.cost ?? 0), 0);
    const fuel = fuelRecords.filter((f) => f.vehicle.vehicleType === type).reduce((s, f) => s + f.amount, 0);
    return { type, repair, fuel };
  });

  async function exportExcel() {
    const { default: ExcelJS } = await import("exceljs");
    const workbook = new ExcelJS.Workbook();

    // Sheet 1: Summary
    const sheet1 = workbook.addWorksheet("สรุปรายเดือน");
    sheet1.addRow(["รายการ", "มูลค่า"]);
    sheet1.addRow(["ค่าซ่อมบำรุง", totalRepair]);
    sheet1.addRow(["ค่าน้ำมัน", totalFuel]);
    sheet1.addRow(["รวมทั้งหมด", totalCost]);

    // Sheet 2: By vehicle
    const sheet2 = workbook.addWorksheet("แยกตามรถ");
    sheet2.addRow(["ทะเบียน", "รถ", "ค่าซ่อม", "ค่าน้ำมัน", "รวม"]);
    byVehicle.forEach((v) => sheet2.addRow([v.plateNumber, `${v.brand} ${v.model}`, v.repair, v.fuel, v.total]));

    // Sheet 3: Work orders
    const sheet3 = workbook.addWorksheet("รายการซ่อม");
    sheet3.addRow(["วันที่", "ทะเบียน", "ประเภท", "รายละเอียด", "อู่", "ค่าใช้จ่าย"]);
    workOrders.forEach((wo) => sheet3.addRow([
      new Date(wo.createdAt).toLocaleDateString("th-TH"),
      wo.vehicle.plateNumber, wo.type, wo.description, wo.garage ?? "", wo.cost ?? 0,
    ]));

    // Sheet 4: Fuel
    const sheet4 = workbook.addWorksheet("รายการน้ำมัน");
    sheet4.addRow(["วันที่", "ทะเบียน", "ลิตร", "มูลค่า", "ไมล์", "ปั๊ม"]);
    fuelRecords.forEach((fr) => sheet4.addRow([
      new Date(fr.date).toLocaleDateString("th-TH"),
      fr.vehicle.plateNumber, fr.liters, fr.amount, fr.mileageAtFill, fr.station ?? "",
    ]));

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `fleet-report-${month}.xlsx`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      {/* Month selector + Export */}
      <div className="flex items-center gap-4">
        <div>
          <label className="text-sm font-medium text-gray-700 mr-2">เดือน</label>
          <input
            type="month"
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            value={month}
            onChange={(e) => router.push(`${pathname}?month=${e.target.value}`)}
          />
        </div>
        <div className="ml-auto">
          <Button variant="secondary" onClick={exportExcel}>
            <Download className="h-4 w-4" />Export Excel
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "ค่าซ่อมบำรุง", value: totalRepair, color: "text-blue-600" },
          { label: "ค่าน้ำมัน", value: totalFuel, color: "text-green-600" },
          { label: "ค่าใช้จ่ายรวม", value: totalCost, color: "text-gray-900" },
        ].map((item) => (
          <Card key={item.label}>
            <CardContent className="py-5">
              <p className="text-xs text-gray-500 mb-1">{item.label}</p>
              <p className={`text-2xl font-bold ${item.color}`}>{formatCurrency(item.value)}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart by vehicle type */}
      {byType.length > 0 && (
        <Card>
          <CardHeader><CardTitle>ค่าใช้จ่ายแยกตามประเภทรถ</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={byType}>
                <XAxis dataKey="type" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(v) => formatCurrency(Number(v))} />
                <Legend formatter={(value) => <span className="text-xs">{value === "repair" ? "ซ่อมบำรุง" : "น้ำมัน"}</span>} />
                <Bar dataKey="repair" name="repair" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="fuel" name="fuel" fill="#22c55e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Table by vehicle */}
      <Card>
        <CardHeader><CardTitle>ค่าใช้จ่ายแยกตามรถ</CardTitle></CardHeader>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {["ทะเบียน", "รถ", "ค่าซ่อมบำรุง", "ค่าน้ำมัน", "รวม"].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {byVehicle.map((v) => (
                <tr key={v.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{v.plateNumber}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{v.brand} {v.model}</td>
                  <td className="px-4 py-3 text-sm text-blue-700">{formatCurrency(v.repair)}</td>
                  <td className="px-4 py-3 text-sm text-green-700">{formatCurrency(v.fuel)}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-gray-900">{formatCurrency(v.total)}</td>
                </tr>
              ))}
              {byVehicle.length === 0 && (
                <tr><td colSpan={5} className="py-10 text-center text-sm text-gray-400">ไม่มีข้อมูลในเดือนนี้</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
