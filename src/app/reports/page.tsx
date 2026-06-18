import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AppLayout } from "@/components/layout/app-layout";
import { ReportsPage } from "./reports-page";

export default async function Reports({
  searchParams,
}: {
  searchParams: Promise<{ month?: string }>;
}) {
  const params = await searchParams;
  const session = await getServerSession(authOptions);
  const role = session?.user?.role;
  if (role !== "admin" && role !== "manager") redirect("/dashboard");

  const month = params.month ?? new Date().toISOString().slice(0, 7);
  const [year, m] = month.split("-").map(Number);
  const startDate = new Date(year, m - 1, 1);
  const endDate = new Date(year, m, 1);

  const [workOrders, fuelRecords, vehicles] = await Promise.all([
    prisma.workOrder.findMany({
      where: { createdAt: { gte: startDate, lt: endDate } },
      include: { vehicle: { select: { plateNumber: true, brand: true, model: true, vehicleType: true, branch: true } } },
      orderBy: { createdAt: "asc" },
    }),
    prisma.fuelRecord.findMany({
      where: { date: { gte: startDate, lt: endDate } },
      include: { vehicle: { select: { plateNumber: true, brand: true, model: true, vehicleType: true, branch: true } } },
      orderBy: { date: "asc" },
    }),
    prisma.vehicle.findMany({ select: { id: true, plateNumber: true, brand: true, model: true } }),
  ]);

  return (
    <AppLayout title="รายงาน">
      <ReportsPage workOrders={workOrders} fuelRecords={fuelRecords} vehicles={vehicles} month={month} />
    </AppLayout>
  );
}
