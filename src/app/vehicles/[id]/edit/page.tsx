import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AppLayout } from "@/components/layout/app-layout";
import { VehicleForm } from "../../vehicle-form";

export default async function EditVehiclePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "admin") redirect("/vehicles");

  const [vehicle, drivers] = await Promise.all([
    prisma.vehicle.findUnique({ where: { id } }),
    prisma.user.findMany({ where: { role: "driver" }, select: { id: true, name: true } }),
  ]);

  if (!vehicle) notFound();

  return (
    <AppLayout title={`แก้ไขรถ ${vehicle.plateNumber}`}>
      <VehicleForm vehicle={vehicle} drivers={drivers} />
    </AppLayout>
  );
}
