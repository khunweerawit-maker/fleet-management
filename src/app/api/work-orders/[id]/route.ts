import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const wo = await prisma.workOrder.findUnique({
    where: { id },
    include: {
      vehicle: { select: { plateNumber: true, brand: true, model: true } },
      createdBy: { select: { name: true } },
    },
  });
  if (!wo) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json(wo);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const role = session.user.role;
  if (role !== "admin" && role !== "maintenance") return NextResponse.json({ message: "Forbidden" }, { status: 403 });

  const data = await req.json();
  const workOrder = await prisma.workOrder.update({
    where: { id },
    data: {
      type: data.type,
      status: data.status,
      description: data.description,
      garage: data.garage || null,
      cost: data.cost ? Number(data.cost) : null,
      mileageAtService: data.mileageAtService ? Number(data.mileageAtService) : null,
      partsReplaced: data.partsReplaced || null,
      completedAt: data.status === "done" ? new Date() : null,
    },
  });

  // Update vehicle status when work order is done
  if (data.status === "done") {
    const remaining = await prisma.workOrder.count({
      where: { vehicleId: workOrder.vehicleId, status: { in: ["pending", "in_progress"] }, id: { not: id } },
    });
    if (remaining === 0) {
      await prisma.vehicle.update({ where: { id: workOrder.vehicleId }, data: { status: "active" } });
    }
  }

  return NextResponse.json(workOrder);
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "admin") return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  await prisma.workOrder.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
