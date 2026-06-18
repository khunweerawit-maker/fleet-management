import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppLayout } from "@/components/layout/app-layout";
import { DashboardContent } from "./dashboard-content";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const role = session?.user?.role;
  const userId = session?.user?.id;

  const [vehicleStats, recentAlerts, monthlyExpenses, topCostVehicles] = await Promise.all([
    prisma.vehicle.groupBy({ by: ["status"], _count: { id: true } }),
    prisma.alert.findMany({
      where: { isRead: false, severity: { in: ["red", "yellow"] } },
      include: { vehicle: { select: { plateNumber: true, brand: true, model: true } } },
      orderBy: [{ severity: "asc" }, { createdAt: "desc" }],
      take: 5,
    }),
    role !== "driver" ? getMonthlyExpenses() : Promise.resolve([]),
    role !== "driver" ? getTopCostVehicles() : Promise.resolve([]),
  ]);

  const totalVehicles = vehicleStats.reduce((s, v) => s + v._count.id, 0);

  return (
    <AppLayout title="แดชบอร์ด">
      <DashboardContent
        vehicleStats={vehicleStats}
        totalVehicles={totalVehicles}
        recentAlerts={recentAlerts}
        monthlyExpenses={monthlyExpenses}
        topCostVehicles={topCostVehicles}
        role={role ?? "driver"}
        userId={userId ?? ""}
      />
    </AppLayout>
  );
}

async function getMonthlyExpenses() {
  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
  sixMonthsAgo.setDate(1);

  const [workOrders, fuelRecords] = await Promise.all([
    prisma.workOrder.findMany({
      where: { createdAt: { gte: sixMonthsAgo }, cost: { not: null } },
      select: { createdAt: true, cost: true },
    }),
    prisma.fuelRecord.findMany({
      where: { date: { gte: sixMonthsAgo } },
      select: { date: true, amount: true },
    }),
  ]);

  const months: Record<string, { month: string; repair: number; fuel: number }> = {};
  for (let i = 5; i >= 0; i--) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    months[key] = { month: key, repair: 0, fuel: 0 };
  }

  workOrders.forEach((wo) => {
    const key = `${wo.createdAt.getFullYear()}-${String(wo.createdAt.getMonth() + 1).padStart(2, "0")}`;
    if (months[key]) months[key].repair += wo.cost ?? 0;
  });
  fuelRecords.forEach((fr) => {
    const key = `${fr.date.getFullYear()}-${String(fr.date.getMonth() + 1).padStart(2, "0")}`;
    if (months[key]) months[key].fuel += fr.amount;
  });

  return Object.values(months);
}

async function getTopCostVehicles() {
  const vehicles = await prisma.vehicle.findMany({
    include: {
      workOrders: { select: { cost: true } },
      fuelRecords: { select: { amount: true } },
    },
    take: 5,
  });

  return vehicles
    .map((v) => ({
      id: v.id,
      plateNumber: v.plateNumber,
      brand: v.brand,
      model: v.model,
      totalCost:
        v.workOrders.reduce((s, wo) => s + (wo.cost ?? 0), 0) +
        v.fuelRecords.reduce((s, fr) => s + fr.amount, 0),
    }))
    .sort((a, b) => b.totalCost - a.totalCost)
    .slice(0, 5);
}
