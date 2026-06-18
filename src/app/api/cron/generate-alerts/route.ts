import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Vercel Cron: runs daily at 07:00 Bangkok time
// vercel.json sets: "crons": [{ "path": "/api/cron/generate-alerts", "schedule": "0 0 * * *" }]

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const now = new Date();
  const in30Days = new Date(now.getTime() + 30 * 86400000);
  const in7Days = new Date(now.getTime() + 7 * 86400000);

  let created = 0;

  // 1. PM Due alerts
  const pmSchedules = await prisma.maintenanceSchedule.findMany({
    include: { vehicle: true },
  });

  for (const schedule of pmSchedules) {
    let severity: "green" | "yellow" | "red" | null = null;
    let message = "";

    if (schedule.intervalType === "time" && schedule.nextDueDate) {
      if (schedule.nextDueDate <= now) {
        severity = "red";
        message = `รถ ${schedule.vehicle.plateNumber} เกินกำหนด PM แล้ว (ครบกำหนด ${schedule.nextDueDate.toLocaleDateString("th-TH")})`;
      } else if (schedule.nextDueDate <= in7Days) {
        severity = "red";
        message = `รถ ${schedule.vehicle.plateNumber} ถึงกำหนด PM ภายใน 7 วัน (${schedule.nextDueDate.toLocaleDateString("th-TH")})`;
      } else if (schedule.nextDueDate <= in30Days) {
        severity = "yellow";
        message = `รถ ${schedule.vehicle.plateNumber} ถึงกำหนด PM ภายใน 30 วัน (${schedule.nextDueDate.toLocaleDateString("th-TH")})`;
      }
    }

    if (schedule.intervalType === "mileage" && schedule.nextDueMileage) {
      const diff = schedule.nextDueMileage - schedule.vehicle.currentMileage;
      if (diff <= 0) {
        severity = "red";
        message = `รถ ${schedule.vehicle.plateNumber} เกินกำหนด PM แล้ว (ไมล์ปัจจุบัน ${schedule.vehicle.currentMileage.toLocaleString()} / ครบรอบ ${schedule.nextDueMileage.toLocaleString()} กม.)`;
      } else if (diff <= 500) {
        severity = "red";
        message = `รถ ${schedule.vehicle.plateNumber} เหลืออีก ${diff.toFixed(0)} กม. จะครบรอบ PM`;
      } else if (diff <= 2000) {
        severity = "yellow";
        message = `รถ ${schedule.vehicle.plateNumber} เหลืออีก ${diff.toFixed(0)} กม. จะครบรอบ PM`;
      }
    }

    if (severity) {
      // Avoid duplicate alerts on the same day
      const existing = await prisma.alert.findFirst({
        where: {
          type: "pm_due",
          relatedVehicleId: schedule.vehicleId,
          createdAt: { gte: new Date(now.getFullYear(), now.getMonth(), now.getDate()) },
        },
      });
      if (!existing) {
        await prisma.alert.create({
          data: { type: "pm_due", relatedVehicleId: schedule.vehicleId, severity, message },
        });
        created++;
      }
    }
  }

  // 2. Document expiry alerts
  const documents = await prisma.vehicleDocument.findMany({
    include: { vehicle: true },
  });

  const docTypeLabel: Record<string, string> = { insurance: "ประกันภัย", tax: "ภาษีรถ", act: "พรบ.", other: "เอกสาร" };

  for (const doc of documents) {
    const expiry = new Date(doc.expiryDate);
    let severity: "green" | "yellow" | "red" | null = null;
    let message = "";

    if (expiry <= now) {
      severity = "red";
      message = `รถ ${doc.vehicle.plateNumber} ${docTypeLabel[doc.type]} หมดอายุแล้ว (${expiry.toLocaleDateString("th-TH")})`;
    } else if (expiry <= in7Days) {
      severity = "red";
      message = `รถ ${doc.vehicle.plateNumber} ${docTypeLabel[doc.type]} หมดอายุภายใน 7 วัน`;
    } else if (expiry <= in30Days) {
      severity = "yellow";
      message = `รถ ${doc.vehicle.plateNumber} ${docTypeLabel[doc.type]} หมดอายุภายใน 30 วัน`;
    }

    if (severity) {
      const existing = await prisma.alert.findFirst({
        where: {
          type: "document_expiry",
          relatedVehicleId: doc.vehicleId,
          createdAt: { gte: new Date(now.getFullYear(), now.getMonth(), now.getDate()) },
        },
      });
      if (!existing) {
        await prisma.alert.create({
          data: { type: "document_expiry", relatedVehicleId: doc.vehicleId, severity, message },
        });
        created++;
      }
    }
  }

  // 3. Repair overdue alerts (in_progress work orders older than 7 days)
  const staleWorkOrders = await prisma.workOrder.findMany({
    where: {
      status: "in_progress",
      createdAt: { lt: new Date(now.getTime() - 7 * 86400000) },
    },
    include: { vehicle: true },
  });

  for (const wo of staleWorkOrders) {
    const existing = await prisma.alert.findFirst({
      where: {
        type: "repair_overdue",
        relatedVehicleId: wo.vehicleId,
        createdAt: { gte: new Date(now.getFullYear(), now.getMonth(), now.getDate()) },
      },
    });
    if (!existing) {
      await prisma.alert.create({
        data: {
          type: "repair_overdue",
          relatedVehicleId: wo.vehicleId,
          severity: "red",
          message: `รถ ${wo.vehicle.plateNumber} อยู่ระหว่างซ่อมเกิน 7 วันแล้ว (เริ่ม ${wo.createdAt.toLocaleDateString("th-TH")})`,
        },
      });
      created++;
    }
  }

  return NextResponse.json({ ok: true, created });
}
