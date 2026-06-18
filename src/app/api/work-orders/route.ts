import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const type = searchParams.get("type");
  const vehicleId = searchParams.get("vehicleId");

  const where: Record<string, unknown> = {};
  if (status) where.status = status;
  if (type) where.type = type;
  if (vehicleId) where.vehicleId = vehicleId;

  const workOrders = await prisma.workOrder.findMany({
    where,
    include: {
      vehicle: { select: { plateNumber: true, brand: true, model: true } },
      createdBy: { select: { name: true } },
    },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(workOrders);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const role = session.user.role;
  if (role !== "admin" && role !== "maintenance") return NextResponse.json({ message: "Forbidden" }, { status: 403 });

  const data = await req.json();
  const workOrder = await prisma.workOrder.create({
    data: {
      vehicleId: data.vehicleId,
      type: data.type,
      status: data.status ?? "pending",
      description: data.description,
      garage: data.garage || null,
      cost: data.cost ? Number(data.cost) : null,
      mileageAtService: data.mileageAtService ? Number(data.mileageAtService) : null,
      partsReplaced: data.partsReplaced || null,
      createdById: session.user.id,
    },
  });

  // Update vehicle status to in_repair if new work order is pending/in_progress
  if (data.status !== "done") {
    await prisma.vehicle.update({ where: { id: data.vehicleId }, data: { status: "in_repair" } });
  }

  return NextResponse.json(workOrder, { status: 201 });
}
