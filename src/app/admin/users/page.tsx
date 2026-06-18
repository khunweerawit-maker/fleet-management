import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AppLayout } from "@/components/layout/app-layout";
import { UserManagement } from "./user-management";

export default async function AdminUsersPage() {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "admin") redirect("/dashboard");

  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, branch: true, createdAt: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <AppLayout title="จัดการผู้ใช้">
      <UserManagement users={users} currentUserId={session.user.id} />
    </AppLayout>
  );
}
