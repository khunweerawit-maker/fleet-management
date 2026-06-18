import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AppLayout } from "@/components/layout/app-layout";
import { WorkOrderForm } from "../work-order-form";

export default async function NewWorkOrderPage({
  searchParams,
}: {
  searchParams: Promise<{ vehicleId?: string }>;
}) {
  const params = await searchParams;
  const session = await getServerSession(authOptions);
  const role = session?.user?.role;
  if (role !== "admin" && role !== "maintenance") redirect("/work-orders");

  const vehicles = await prisma.vehicle.findMany({
    select: { id: true, plateNumber: true, brand: true, model: true },
    where: { status: { not: "sold" } },
    orderBy: { plateNumber: "asc" },
  });

  return (
    <AppLayout title="สร้างงานซ่อมใหม่">
      <WorkOrderForm vehicles={vehicles} defaultVehicleId={params.vehicleId} />
    </AppLayout>
  );
}
