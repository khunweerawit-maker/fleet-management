import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { hash } from "bcryptjs";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "admin") return NextResponse.json({ message: "Forbidden" }, { status: 403 });

  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, branch: true, createdAt: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(users);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "admin") return NextResponse.json({ message: "Forbidden" }, { status: 403 });

  const data = await req.json();
  const existing = await prisma.user.findUnique({ where: { email: data.email } });
  if (existing) return NextResponse.json({ message: "อีเมลนี้มีในระบบแล้ว" }, { status: 409 });

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: await hash(data.password, 12),
      role: data.role,
      branch: data.branch || null,
    },
    select: { id: true, name: true, email: true, role: true, branch: true, createdAt: true },
  });
  return NextResponse.json(user, { status: 201 });
}
