import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AppLayout } from "@/components/layout/app-layout";
import { VehicleForm } from "../vehicle-form";

export default async function NewVehiclePage() {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "admin") redirect("/vehicles");

  const drivers = await prisma.user.findMany({
    where: { role: "driver" },
    select: { id: true, name: true },
  });

  return (
    <AppLayout title="เพิ่มรถใหม่">
      <VehicleForm drivers={drivers} />
    </AppLayout>
  );
}
