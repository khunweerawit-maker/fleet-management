import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AppLayout } from "@/components/layout/app-layout";
import { WorkOrderList } from "./work-order-list";

export default async function WorkOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; type?: string; view?: string }>;
}) {
  const params = await searchParams;
  const session = await getServerSession(authOptions);
  const role = session?.user?.role;

  const where: Record<string, unknown> = {};
  if (params.status) where.status = params.status;
  if (params.type) where.type = params.type;

  const workOrders = await prisma.workOrder.findMany({
    where,
    include: {
      vehicle: { select: { plateNumber: true, brand: true, model: true } },
      createdBy: { select: { name: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <AppLayout title="งานซ่อมบำรุง">
      <WorkOrderList workOrders={workOrders} role={role ?? "driver"} view={params.view ?? "table"} />
    </AppLayout>
  );
}
