import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppLayout } from "@/components/layout/app-layout";
import { notFound } from "next/navigation";
import { VehicleDetail } from "./vehicle-detail";

export default async function VehicleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  const role = session?.user?.role;

  const vehicle = await prisma.vehicle.findUnique({
    where: { id },
    include: {
      driver: { select: { id: true, name: true, email: true } },
      documents: { orderBy: { expiryDate: "asc" } },
      workOrders: {
        include: { createdBy: { select: { name: true } } },
        orderBy: { createdAt: "desc" },
      },
      maintenanceSchedules: true,
      fuelRecords: { orderBy: { date: "desc" }, take: 20 },
      issueReports: {
        include: { reportedBy: { select: { name: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!vehicle) notFound();

  return (
    <AppLayout title={`รถ ${vehicle.plateNumber}`}>
      <VehicleDetail vehicle={vehicle} role={role ?? "driver"} />
    </AppLayout>
  );
}
