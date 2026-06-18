import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const vehicleId = searchParams.get("vehicleId");
  const month = searchParams.get("month"); // format: YYYY-MM

  const where: Record<string, unknown> = {};
  if (vehicleId) where.vehicleId = vehicleId;
  if (month) {
    const [year, m] = month.split("-").map(Number);
    where.date = {
      gte: new Date(year, m - 1, 1),
      lt: new Date(year, m, 1),
    };
  }

  const records = await prisma.fuelRecord.findMany({
    where,
    include: { vehicle: { select: { plateNumber: true, brand: true, model: true } } },
    orderBy: { date: "desc" },
  });
  return NextResponse.json(records);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const role = session.user.role;
  if (role !== "admin" && role !== "maintenance" && role !== "manager")
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });

  const data = await req.json();

  if (Array.isArray(data)) {
    // Bulk import
    const records = await prisma.fuelRecord.createMany({
      data: data.map((r: any) => ({
        vehicleId: r.vehicleId,
        date: new Date(r.date),
        liters: Number(r.liters),
        amount: Number(r.amount),
        mileageAtFill: Number(r.mileageAtFill),
        station: r.station || null,
        source: "csv_import",
        createdById: session.user.id,
      })),
    });
    return NextResponse.json(records, { status: 201 });
  }

  const record = await prisma.fuelRecord.create({
    data: {
      vehicleId: data.vehicleId,
      date: new Date(data.date),
      liters: Number(data.liters),
      amount: Number(data.amount),
      mileageAtFill: Number(data.mileageAtFill),
      station: data.station || null,
      source: "manual_entry",
      createdById: session.user.id,
    },
  });
  return NextResponse.json(record, { status: 201 });
}
