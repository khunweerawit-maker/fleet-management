import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppLayout } from "@/components/layout/app-layout";
import { notFound } from "next/navigation";
import { WorkOrderDetail } from "./work-order-detail";

export default async function WorkOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  const role = session?.user?.role;

  const workOrder = await prisma.workOrder.findUnique({
    where: { id },
    include: {
      vehicle: { select: { id: true, plateNumber: true, brand: true, model: true } },
      createdBy: { select: { name: true } },
    },
  });

  if (!workOrder) notFound();

  const vehicles = await prisma.vehicle.findMany({
    select: { id: true, plateNumber: true, brand: true, model: true },
    where: { status: { not: "sold" } },
    orderBy: { plateNumber: "asc" },
  });

  return (
    <AppLayout title={`งานซ่อม — ${workOrder.vehicle.plateNumber}`}>
      <WorkOrderDetail workOrder={workOrder} vehicles={vehicles} role={role ?? "driver"} />
    </AppLayout>
  );
}
