"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { Car, Wrench, AlertTriangle, TrendingUp } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";
import type { VehicleStatus, AlertSeverity, AlertType } from "@/generated/prisma";

const STATUS_COLORS: Record<VehicleStatus, string> = {
  active: "#22c55e",
  in_repair: "#f59e0b",
  parked: "#9ca3af",
  sold: "#6b7280",
};

const STATUS_LABELS: Record<VehicleStatus, string> = {
  active: "พร้อมใช้",
  in_repair: "กำลังซ่อม",
  parked: "จอดพัก",
  sold: "ขายแล้ว",
};

const SEVERITY_VARIANT: Record<AlertSeverity, "green" | "yellow" | "red"> = {
  green: "green",
  yellow: "yellow",
  red: "red",
};

const ALERT_LABELS: Record<AlertType, string> = {
  pm_due: "ครบรอบ PM",
  document_expiry: "เอกสารหมดอายุ",
  repair_overdue: "ซ่อมเกินกำหนด",
};

interface Props {
  vehicleStats: { status: VehicleStatus; _count: { id: number } }[];
  totalVehicles: number;
  recentAlerts: {
    id: string; type: AlertType; severity: AlertSeverity; message: string; createdAt: Date;
    vehicle: { plateNumber: string; brand: string; model: string };
  }[];
  monthlyExpenses: { month: string; repair: number; fuel: number }[];
  topCostVehicles: { id: string; plateNumber: string; brand: string; model: string; totalCost: number }[];
  role: string;
  userId: string;
}

export function DashboardContent({ vehicleStats, totalVehicles, recentAlerts, monthlyExpenses, topCostVehicles, role }: Props) {
  const pieData = vehicleStats.map((s) => ({
    name: STATUS_LABELS[s.status],
    value: s._count.id,
    color: STATUS_COLORS[s.status],
  }));

  const activeCount = vehicleStats.find((s) => s.status === "active")?._count.id ?? 0;
  const inRepairCount = vehicleStats.find((s) => s.status === "in_repair")?._count.id ?? 0;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={<Car className="h-5 w-5 text-blue-600" />} label="รถทั้งหมด" value={totalVehicles} bg="bg-blue-50" />
        <StatCard icon={<Car className="h-5 w-5 text-green-600" />} label="พร้อมใช้งาน" value={activeCount} bg="bg-green-50" />
        <StatCard icon={<Wrench className="h-5 w-5 text-yellow-600" />} label="กำลังซ่อม" value={inRepairCount} bg="bg-yellow-50" />
        <StatCard icon={<AlertTriangle className="h-5 w-5 text-red-600" />} label="แจ้งเตือนด่วน" value={recentAlerts.filter((a) => a.severity === "red").length} bg="bg-red-50" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Pie Chart */}
        <Card>
          <CardHeader><CardTitle>สัดส่วนสถานะรถ</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" paddingAngle={3}>
                  {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Legend formatter={(value) => <span className="text-xs text-gray-600">{value}</span>} />
                <Tooltip formatter={(value) => [`${value} คัน`]} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Bar Chart — only for non-drivers */}
        {role !== "driver" && (
          <Card className="lg:col-span-2">
            <CardHeader><CardTitle>ค่าใช้จ่ายรายเดือน (6 เดือนล่าสุด)</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={monthlyExpenses}>
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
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
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Alerts */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>การแจ้งเตือนเร่งด่วน</CardTitle>
            <Link href="/notifications" className="text-xs text-blue-600 hover:underline">ดูทั้งหมด</Link>
          </CardHeader>
          <CardContent className="p-0">
            {recentAlerts.length === 0 ? (
              <p className="px-6 py-8 text-center text-sm text-gray-400">ไม่มีการแจ้งเตือน</p>
            ) : (
              <ul className="divide-y divide-gray-100">
                {recentAlerts.map((alert) => (
                  <li key={alert.id} className="flex items-start gap-3 px-6 py-3">
                    <Badge variant={SEVERITY_VARIANT[alert.severity]}>{ALERT_LABELS[alert.type]}</Badge>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-gray-800 truncate">{alert.message}</p>
                      <p className="text-xs text-gray-500">{alert.vehicle.plateNumber} · {alert.vehicle.brand} {alert.vehicle.model}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        {/* Top Cost Vehicles */}
        {role !== "driver" && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>รถค่าใช้จ่ายสูงสุด</CardTitle>
              <TrendingUp className="h-4 w-4 text-gray-400" />
            </CardHeader>
            <CardContent className="p-0">
              <ul className="divide-y divide-gray-100">
                {topCostVehicles.map((v, i) => (
                  <li key={v.id} className="flex items-center gap-4 px-6 py-3">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-600">{i + 1}</span>
                    <div className="flex-1 min-w-0">
                      <Link href={`/vehicles/${v.id}`} className="text-sm font-medium text-gray-900 hover:text-blue-600">{v.plateNumber}</Link>
                      <p className="text-xs text-gray-500">{v.brand} {v.model}</p>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">{formatCurrency(v.totalCost)}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, bg }: { icon: React.ReactNode; label: string; value: number; bg: string }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 py-5">
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${bg}`}>{icon}</div>
        <div>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <p className="text-xs text-gray-500">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

