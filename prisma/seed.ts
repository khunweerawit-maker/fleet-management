import { PrismaClient } from "../src/generated/prisma";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: "admin@fleet.com" },
    update: {},
    create: {
      name: "ผู้ดูแลระบบ",
      email: "admin@fleet.com",
      password: await hash("admin1234", 12),
      role: "admin",
      branch: "สำนักงานใหญ่",
    },
  });

  const maintenance = await prisma.user.upsert({
    where: { email: "tech@fleet.com" },
    update: {},
    create: {
      name: "ช่างเทคนิค สมชาย",
      email: "tech@fleet.com",
      password: await hash("tech1234", 12),
      role: "maintenance",
      branch: "สำนักงานใหญ่",
    },
  });

  const manager = await prisma.user.upsert({
    where: { email: "manager@fleet.com" },
    update: {},
    create: {
      name: "ผู้จัดการ สมหญิง",
      email: "manager@fleet.com",
      password: await hash("manager1234", 12),
      role: "manager",
      branch: "สำนักงานใหญ่",
    },
  });

  const driver = await prisma.user.upsert({
    where: { email: "driver@fleet.com" },
    update: {},
    create: {
      name: "คนขับ สมศักดิ์",
      email: "driver@fleet.com",
      password: await hash("driver1234", 12),
      role: "driver",
      branch: "สำนักงานใหญ่",
    },
  });

  // Create sample vehicles
  const v1 = await prisma.vehicle.upsert({
    where: { plateNumber: "กก 1234 กรุงเทพ" },
    update: {},
    create: {
      plateNumber: "กก 1234 กรุงเทพ",
      brand: "Toyota",
      model: "Fortuner",
      year: 2022,
      vehicleType: "รถ SUV",
      registeredDate: new Date("2022-01-15"),
      status: "active",
      currentMileage: 45000,
      branch: "สำนักงานใหญ่",
      driverId: driver.id,
    },
  });

  const v2 = await prisma.vehicle.upsert({
    where: { plateNumber: "ขข 5678 กรุงเทพ" },
    update: {},
    create: {
      plateNumber: "ขข 5678 กรุงเทพ",
      brand: "Isuzu",
      model: "D-Max",
      year: 2021,
      vehicleType: "รถกระบะ",
      registeredDate: new Date("2021-06-01"),
      status: "in_repair",
      currentMileage: 78000,
      branch: "สำนักงานใหญ่",
    },
  });

  const v3 = await prisma.vehicle.upsert({
    where: { plateNumber: "คค 9012 กรุงเทพ" },
    update: {},
    create: {
      plateNumber: "คค 9012 กรุงเทพ",
      brand: "Honda",
      model: "City",
      year: 2023,
      vehicleType: "รถเก๋ง",
      registeredDate: new Date("2023-03-20"),
      status: "active",
      currentMileage: 22000,
      branch: "สาขาเชียงใหม่",
    },
  });

  // Vehicle documents
  await prisma.vehicleDocument.createMany({
    data: [
      { vehicleId: v1.id, type: "insurance", expiryDate: new Date("2026-01-14") },
      { vehicleId: v1.id, type: "tax", expiryDate: new Date("2025-07-10") },
      { vehicleId: v1.id, type: "act", expiryDate: new Date("2026-01-14") },
      { vehicleId: v2.id, type: "insurance", expiryDate: new Date("2025-07-01") },
      { vehicleId: v2.id, type: "tax", expiryDate: new Date("2025-06-25") },
    ],
    skipDuplicates: true,
  });

  // Maintenance schedules
  await prisma.maintenanceSchedule.createMany({
    data: [
      {
        vehicleId: v1.id,
        intervalType: "mileage",
        intervalValue: 10000,
        lastServiceMileage: 40000,
        lastServiceDate: new Date("2025-12-01"),
        nextDueMileage: 50000,
      },
      {
        vehicleId: v2.id,
        intervalType: "time",
        intervalValue: 3,
        lastServiceDate: new Date("2025-09-01"),
        nextDueDate: new Date("2025-12-01"),
      },
    ],
    skipDuplicates: true,
  });

  // Work orders
  await prisma.workOrder.createMany({
    data: [
      {
        vehicleId: v2.id,
        type: "repair",
        status: "in_progress",
        description: "เปลี่ยนเบรกหน้า-หลัง และตรวจเช็คระบบเบรก",
        garage: "อู่โชคชัย",
        cost: 8500,
        mileageAtService: 78000,
        createdById: maintenance.id,
      },
      {
        vehicleId: v1.id,
        type: "PM",
        status: "done",
        description: "เปลี่ยนน้ำมันเครื่อง, กรองน้ำมัน, ตรวจเช็คระบบทั่วไป",
        garage: "Toyota Service Center",
        cost: 3200,
        mileageAtService: 40000,
        completedAt: new Date("2025-12-05"),
        createdById: maintenance.id,
      },
    ],
    skipDuplicates: true,
  });

  // Fuel records
  const fuelData = [
    { vehicleId: v1.id, date: new Date("2026-01-05"), liters: 45.2, amount: 1832.6, mileageAtFill: 40500, station: "PTT พระราม 9" },
    { vehicleId: v1.id, date: new Date("2026-02-10"), liters: 48.5, amount: 1965.3, mileageAtFill: 42000, station: "Shell สุขุมวิท" },
    { vehicleId: v1.id, date: new Date("2026-03-15"), liters: 46.0, amount: 1864.2, mileageAtFill: 43500, station: "PTT พระราม 9" },
    { vehicleId: v1.id, date: new Date("2026-04-20"), liters: 50.1, amount: 2029.1, mileageAtFill: 44800, station: "Caltex รามคำแหง" },
    { vehicleId: v3.id, date: new Date("2026-01-08"), liters: 30.5, amount: 1237.3, mileageAtFill: 19000, station: "PTT เชียงใหม่" },
    { vehicleId: v3.id, date: new Date("2026-02-20"), liters: 32.1, amount: 1302.1, mileageAtFill: 20800, station: "BCP นิมมานเหมินทร์" },
    { vehicleId: v3.id, date: new Date("2026-03-25"), liters: 29.8, amount: 1208.9, mileageAtFill: 21900, station: "PTT เชียงใหม่" },
  ];

  for (const fd of fuelData) {
    await prisma.fuelRecord.create({ data: { ...fd, source: "manual_entry", createdById: maintenance.id } });
  }

  // Sample alert
  await prisma.alert.createMany({
    data: [
      {
        type: "pm_due",
        relatedVehicleId: v1.id,
        severity: "yellow",
        message: "รถ กก 1234 กรุงเทพ เหลืออีก 5,000 กม. จะครบรอบ PM",
        isRead: false,
      },
      {
        type: "document_expiry",
        relatedVehicleId: v2.id,
        severity: "red",
        message: "รถ ขข 5678 กรุงเทพ ประกันภัยหมดอายุภายใน 7 วัน",
        isRead: false,
      },
      {
        type: "repair_overdue",
        relatedVehicleId: v2.id,
        severity: "red",
        message: "รถ ขข 5678 กรุงเทพ อยู่ระหว่างซ่อมเกิน 7 วันแล้ว",
        isRead: false,
      },
    ],
    skipDuplicates: true,
  });

  console.log("✓ Seed completed");
  console.log("  Admin:      admin@fleet.com / admin1234");
  console.log("  Maintenance: tech@fleet.com / tech1234");
  console.log("  Manager:    manager@fleet.com / manager1234");
  console.log("  Driver:     driver@fleet.com / driver1234");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
