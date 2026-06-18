"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Papa from "papaparse";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatDate, formatNumber } from "@/lib/utils";
import { Upload, Plus, Fuel } from "lucide-react";

interface Vehicle { id: string; plateNumber: string; brand: string; model: string; }

export function FuelPage({ vehicles, recentRecords, vehicleEfficiency, role }: {
  vehicles: Vehicle[];
  recentRecords: any[];
  vehicleEfficiency: any[];
  role: string;
}) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [tab, setTab] = useState<"records" | "entry" | "import" | "efficiency">("records");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [csvPreview, setCsvPreview] = useState<any[]>([]);

  async function handleSingleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true); setError(""); setSuccess("");
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries());

    const res = await fetch("/api/fuel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setLoading(false);
    if (res.ok) {
      setSuccess("บันทึกสำเร็จ");
      (e.target as HTMLFormElement).reset();
      router.refresh();
    } else {
      const json = await res.json().catch(() => ({}));
      setError(json.message ?? "เกิดข้อผิดพลาด");
    }
  }

  function handleCsvFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => setCsvPreview(results.data as any[]),
    });
  }

  async function handleCsvImport() {
    setLoading(true); setError(""); setSuccess("");
    const mapped = csvPreview.map((row) => ({
      vehicleId: vehicles.find((v) => v.plateNumber === row["plateNumber"] || v.plateNumber === row["ทะเบียน"])?.id,
      date: row["date"] || row["วันที่"],
      liters: row["liters"] || row["ลิตร"],
      amount: row["amount"] || row["มูลค่า"],
      mileageAtFill: row["mileageAtFill"] || row["ไมล์"],
      station: row["station"] || row["ปั๊ม"] || null,
    })).filter((r) => r.vehicleId);

    const res = await fetch("/api/fuel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(mapped),
    });
    setLoading(false);
    if (res.ok) {
      setSuccess(`นำเข้าข้อมูลสำเร็จ ${mapped.length} รายการ`);
      setCsvPreview([]);
      if (fileRef.current) fileRef.current.value = "";
      router.refresh();
    } else {
      setError("เกิดข้อผิดพลาดในการนำเข้า");
    }
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200">
        <nav className="flex gap-6">
          {[
            { key: "records", label: "ประวัติ" },
            { key: "entry", label: "บันทึกรายการ" },
            { key: "import", label: "นำเข้า CSV/Excel" },
            { key: "efficiency", label: "ประสิทธิภาพเชื้อเพลิง" },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key as any)}
              className={`py-3 text-sm font-medium border-b-2 transition-colors ${tab === t.key ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </div>

      {tab === "records" && (
        <Card>
          <CardHeader><CardTitle>รายการเติมน้ำมันล่าสุด</CardTitle></CardHeader>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {["รถ", "วันที่", "ลิตร", "มูลค่า", "ไมล์", "ปั๊ม", "แหล่งข้อมูล"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {recentRecords.map((r) => (
                  <tr key={r.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <p className="text-sm font-medium text-gray-900">{r.vehicle.plateNumber}</p>
                      <p className="text-xs text-gray-500">{r.vehicle.brand} {r.vehicle.model}</p>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{formatDate(r.date)}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{r.liters.toFixed(2)}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{formatCurrency(r.amount)}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{formatNumber(r.mileageAtFill)} กม.</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{r.station ?? "-"}</td>
                    <td className="px-4 py-3">
                      <Badge variant={r.source === "csv_import" ? "blue" : "gray"}>
                        {r.source === "csv_import" ? "นำเข้า" : "กรอกมือ"}
                      </Badge>
                    </td>
                  </tr>
                ))}
                {recentRecords.length === 0 && (
                  <tr><td colSpan={7} className="py-10 text-center text-sm text-gray-400">ไม่มีข้อมูล</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {tab === "entry" && (
        <form onSubmit={handleSingleSubmit}>
          <Card className="max-w-xl">
            <CardHeader><CardTitle>บันทึกรายการเติมน้ำมัน</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <Select label="รถ *" name="vehicleId" required>
                <option value="">เลือกรถ</option>
                {vehicles.map((v) => <option key={v.id} value={v.id}>{v.plateNumber} — {v.brand} {v.model}</option>)}
              </Select>
              <div className="grid grid-cols-2 gap-4">
                <Input label="วันที่ *" name="date" type="date" required />
                <Input label="ปริมาณ (ลิตร) *" name="liters" type="number" step="0.01" min="0" required />
                <Input label="มูลค่า (บาท) *" name="amount" type="number" step="0.01" min="0" required />
                <Input label="ไมล์ขณะเติม *" name="mileageAtFill" type="number" min="0" required />
                <Input label="ปั๊มน้ำมัน" name="station" />
              </div>
              {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
              {success && <p className="text-sm text-green-600 bg-green-50 rounded-lg px-3 py-2">{success}</p>}
              <Button type="submit" disabled={loading}>
                <Plus className="h-4 w-4" />{loading ? "กำลังบันทึก..." : "บันทึก"}
              </Button>
            </CardContent>
          </Card>
        </form>
      )}

      {tab === "import" && (
        <Card className="max-w-2xl">
          <CardHeader><CardTitle>นำเข้าข้อมูลจาก CSV</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border-2 border-dashed border-gray-200 p-8 text-center">
              <Upload className="h-8 w-8 text-gray-400 mx-auto mb-3" />
              <p className="text-sm text-gray-600 mb-1">อัปโหลดไฟล์ CSV ที่มีคอลัมน์:</p>
              <p className="text-xs text-gray-400 font-mono">plateNumber, date, liters, amount, mileageAtFill, station</p>
              <p className="text-xs text-gray-400 mt-1">หรือภาษาไทย: ทะเบียน, วันที่, ลิตร, มูลค่า, ไมล์, ปั๊ม</p>
              <input ref={fileRef} type="file" accept=".csv" onChange={handleCsvFile} className="hidden" id="csv-upload" />
              <label htmlFor="csv-upload">
                <Button type="button" variant="secondary" className="mt-4" onClick={() => fileRef.current?.click()}>
                  <Upload className="h-4 w-4" />เลือกไฟล์
                </Button>
              </label>
            </div>

            {csvPreview.length > 0 && (
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">ตัวอย่างข้อมูล ({csvPreview.length} แถว)</p>
                <div className="overflow-x-auto rounded-lg border border-gray-200">
                  <table className="min-w-full text-xs">
                    <thead className="bg-gray-50">
                      <tr>{Object.keys(csvPreview[0]).map((k) => <th key={k} className="px-3 py-2 text-left text-gray-500">{k}</th>)}</tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {csvPreview.slice(0, 5).map((row, i) => (
                        <tr key={i}>{Object.values(row as object).map((v, j) => <td key={j} className="px-3 py-2 text-gray-700">{v as string}</td>)}</tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2 mt-2">{error}</p>}
                {success && <p className="text-sm text-green-600 bg-green-50 rounded-lg px-3 py-2 mt-2">{success}</p>}
                <Button onClick={handleCsvImport} disabled={loading} className="mt-3">
                  <Fuel className="h-4 w-4" />{loading ? "กำลังนำเข้า..." : `นำเข้า ${csvPreview.length} รายการ`}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {tab === "efficiency" && (
        <Card>
          <CardHeader><CardTitle>ประสิทธิภาพการใช้เชื้อเพลิง (กม./ลิตร)</CardTitle></CardHeader>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {["#", "ทะเบียน", "รถ", "กม./ลิตร", "รวมลิตร", "รวมค่าน้ำมัน"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {vehicleEfficiency.map((v, i) => (
                  <tr key={v.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-500">{i + 1}</td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{v.plateNumber}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{v.brand} {v.model}</td>
                    <td className="px-4 py-3">
                      <span className={`text-sm font-semibold ${v.kmPerLiter >= 12 ? "text-green-600" : v.kmPerLiter >= 8 ? "text-yellow-600" : "text-red-600"}`}>
                        {v.kmPerLiter.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{v.totalLiters.toFixed(2)} ล.</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{formatCurrency(v.totalCost)}</td>
                  </tr>
                ))}
                {vehicleEfficiency.length === 0 && (
                  <tr><td colSpan={6} className="py-10 text-center text-sm text-gray-400">ไม่มีข้อมูลเพียงพอ</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
