import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppLayout } from "@/components/layout/app-layout";
import { FuelPage } from "./fuel-page";

export default async function FuelManagementPage() {
  const session = await getServerSession(authOptions);

  const [vehicles, recentRecords] = await Promise.all([
    prisma.vehicle.findMany({
      select: { id: true, plateNumber: true, brand: true, model: true },
      where: { status: { not: "sold" } },
      orderBy: { plateNumber: "asc" },
    }),
    prisma.fuelRecord.findMany({
      include: { vehicle: { select: { plateNumber: true, brand: true, model: true } } },
      orderBy: { date: "desc" },
      take: 50,
    }),
  ]);

  // Fuel efficiency per vehicle
  const vehicleEfficiency = await computeEfficiency();

  return (
    <AppLayout title="บันทึกน้ำมัน">
      <FuelPage
        vehicles={vehicles}
        recentRecords={recentRecords}
        vehicleEfficiency={vehicleEfficiency}
        role={session?.user?.role ?? "driver"}
      />
    </AppLayout>
  );
}

async function computeEfficiency() {
  const vehicles = await prisma.vehicle.findMany({
    include: {
      fuelRecords: { orderBy: { mileageAtFill: "asc" } },
    },
  });

  return vehicles
    .map((v) => {
      const records = v.fuelRecords;
      if (records.length < 2) return null;
      const totalKm = records[records.length - 1].mileageAtFill - records[0].mileageAtFill;
      const totalLiters = records.slice(1).reduce((s, r) => s + r.liters, 0);
      const totalCost = records.reduce((s, r) => s + r.amount, 0);
      if (totalLiters === 0) return null;
      return {
        id: v.id,
        plateNumber: v.plateNumber,
        brand: v.brand,
        model: v.model,
        kmPerLiter: totalKm / totalLiters,
        totalLiters,
        totalCost,
      };
    })
    .filter(Boolean)
    .sort((a, b) => (b?.kmPerLiter ?? 0) - (a?.kmPerLiter ?? 0));
}
