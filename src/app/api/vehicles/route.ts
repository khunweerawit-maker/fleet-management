import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const vehicles = await prisma.vehicle.findMany({ include: { driver: { select: { name: true } } }, orderBy: { createdAt: "desc" } });
  return NextResponse.json(vehicles);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "admin") return NextResponse.json({ message: "Forbidden" }, { status: 403 });

  const data = await req.json();
  const vehicle = await prisma.vehicle.create({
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
  return NextResponse.json(vehicle, { status: 201 });
}
