import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "admin") return NextResponse.json({ message: "Forbidden" }, { status: 403 });

  const data = await req.json();
  const vehicle = await prisma.vehicle.update({
    where: { id },
    data: {
      plateNumber: data.plateNumber,
      brand: data.brand,
      model: data.model,
      year: data.year,
      vehicleType: data.vehicleType,
      registeredDate: new Date(data.registeredDate),
      status: data.status,
      currentMileage: data.currentMileage ?? 0,
      mileageSource: data.mileageSource ?? "manual",
      branch: data.branch || null,
      photoUrl: data.photoUrl || null,
      driverId: data.driverId || null,
    },
  });
  return NextResponse.json(vehicle);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "admin") return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  await prisma.vehicle.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
