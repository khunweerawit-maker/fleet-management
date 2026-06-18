import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppLayout } from "@/components/layout/app-layout";
import { VehicleList } from "./vehicle-list";

export default async function VehiclesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; type?: string; branch?: string; q?: string }>;
}) {
  const params = await searchParams;
  const session = await getServerSession(authOptions);
  const role = session?.user?.role;
  const userId = session?.user?.id;

  const where: Record<string, unknown> = {};
  if (params.status) where.status = params.status;
  if (params.type) where.vehicleType = params.type;
  if (params.branch) where.branch = params.branch;
  if (params.q) {
    where.OR = [
      { plateNumber: { contains: params.q, mode: "insensitive" } },
      { brand: { contains: params.q, mode: "insensitive" } },
      { model: { contains: params.q, mode: "insensitive" } },
    ];
  }
  if (role === "driver") where.driverId = userId;

  const vehicles = await prisma.vehicle.findMany({
    where,
    include: { driver: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });

  const vehicleTypes = await prisma.vehicle.findMany({
    select: { vehicleType: true },
    distinct: ["vehicleType"],
  });

  return (
    <AppLayout title="ข้อมูลรถ">
      <VehicleList vehicles={vehicles} vehicleTypes={vehicleTypes.map((v) => v.vehicleType)} role={role ?? "driver"} />
    </AppLayout>
  );
}
