import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const isRead = searchParams.get("isRead");
  const severity = searchParams.get("severity");
  const type = searchParams.get("type");

  const where: Record<string, unknown> = {};
  if (isRead !== null) where.isRead = isRead === "true";
  if (severity) where.severity = severity;
  if (type) where.type = type;

  const alerts = await prisma.alert.findMany({
    where,
    include: { vehicle: { select: { plateNumber: true, brand: true, model: true } } },
    orderBy: [{ severity: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json(alerts);
}

export async function PATCH(req: NextRequest) {
  const data = await req.json();
  if (data.markAllRead) {
    await prisma.alert.updateMany({ where: { isRead: false }, data: { isRead: true } });
    return NextResponse.json({ ok: true });
  }
  if (data.id) {
    await prisma.alert.update({ where: { id: data.id }, data: { isRead: true } });
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ message: "Bad request" }, { status: 400 });
}
