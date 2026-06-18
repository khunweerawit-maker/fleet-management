import { prisma } from "@/lib/prisma";
import { AppLayout } from "@/components/layout/app-layout";
import { NotificationCenter } from "./notification-center";

export default async function NotificationsPage({
  searchParams,
}: {
  searchParams: Promise<{ severity?: string; type?: string; isRead?: string }>;
}) {
  const params = await searchParams;

  const where: Record<string, unknown> = {};
  if (params.severity) where.severity = params.severity;
  if (params.type) where.type = params.type;
  if (params.isRead !== undefined) where.isRead = params.isRead === "true";

  const alerts = await prisma.alert.findMany({
    where,
    include: { vehicle: { select: { id: true, plateNumber: true, brand: true, model: true } } },
    orderBy: [{ isRead: "asc" }, { severity: "asc" }, { createdAt: "desc" }],
  });

  return (
    <AppLayout title="การแจ้งเตือน">
      <NotificationCenter alerts={alerts} />
    </AppLayout>
  );
}
