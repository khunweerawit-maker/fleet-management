"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Select } from "@/components/ui/input";
import { formatDate } from "@/lib/utils";
import type { Role } from "@/generated/prisma";

const ROLE_LABELS: Record<Role, string> = {
  admin: "ผู้ดูแลระบบ",
  maintenance: "ฝ่ายซ่อมบำรุง",
  manager: "ผู้จัดการ",
  driver: "คนขับ",
};
const ROLE_VARIANT: Record<Role, "blue" | "yellow" | "green" | "gray"> = {
  admin: "blue",
  maintenance: "yellow",
  manager: "green",
  driver: "gray",
};

interface User { id: string; name: string; email: string; role: Role; branch: string | null; createdAt: Date; }

export function UserManagement({ users, currentUserId }: { users: User[]; currentUserId: string }) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true); setError("");
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries());

    const url = editUser ? `/api/users/${editUser.id}` : "/api/users";
    const method = editUser ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setLoading(false);
    if (res.ok) {
      setShowForm(false); setEditUser(null);
      router.refresh();
    } else {
      const json = await res.json().catch(() => ({}));
      setError(json.message ?? "เกิดข้อผิดพลาด");
    }
  }

  async function deleteUser(id: string, name: string) {
    if (!confirm(`ลบผู้ใช้ "${name}" ใช่หรือไม่?`)) return;
    await fetch(`/api/users/${id}`, { method: "DELETE" });
    router.refresh();
  }

  const isFormOpen = showForm || editUser !== null;

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button onClick={() => { setEditUser(null); setShowForm(true); }}>
          <Plus className="h-4 w-4" />เพิ่มผู้ใช้
        </Button>
      </div>

      {isFormOpen && (
        <Card className="max-w-xl">
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <h3 className="text-base font-semibold text-gray-900">{editUser ? "แก้ไขผู้ใช้" : "เพิ่มผู้ใช้ใหม่"}</h3>
            <div className="grid grid-cols-2 gap-4">
              <Input label="ชื่อ *" name="name" defaultValue={editUser?.name} required />
              <Input label="อีเมล *" name="email" type="email" defaultValue={editUser?.email} required />
              <Input label={editUser ? "รหัสผ่านใหม่ (เว้นว่างเพื่อคงเดิม)" : "รหัสผ่าน *"} name="password" type="password" required={!editUser} />
              <Select label="สิทธิ์ *" name="role" defaultValue={editUser?.role ?? "driver"} required>
                <option value="admin">ผู้ดูแลระบบ</option>
                <option value="maintenance">ฝ่ายซ่อมบำรุง</option>
                <option value="manager">ผู้จัดการ</option>
                <option value="driver">คนขับ</option>
              </Select>
              <Input label="สาขา" name="branch" defaultValue={editUser?.branch ?? ""} />
            </div>
            {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
            <div className="flex gap-3">
              <Button type="submit" disabled={loading}>{loading ? "กำลังบันทึก..." : "บันทึก"}</Button>
              <Button type="button" variant="secondary" onClick={() => { setShowForm(false); setEditUser(null); setError(""); }}>ยกเลิก</Button>
            </div>
          </form>
        </Card>
      )}

      <Card>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {["ชื่อ", "อีเมล", "สิทธิ์", "สาขา", "วันที่สร้าง", ""].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-medium text-gray-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">
                    {u.name}
                    {u.id === currentUserId && <span className="ml-2 text-xs text-blue-600">(คุณ)</span>}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{u.email}</td>
                  <td className="px-4 py-3"><Badge variant={ROLE_VARIANT[u.role]}>{ROLE_LABELS[u.role]}</Badge></td>
                  <td className="px-4 py-3 text-sm text-gray-600">{u.branch ?? "-"}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{formatDate(u.createdAt)}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => { setEditUser(u); setShowForm(false); setError(""); }} className="p-1 text-gray-400 hover:text-blue-600">
                        <Pencil className="h-4 w-4" />
                      </button>
                      {u.id !== currentUserId && (
                        <button onClick={() => deleteUser(u.id, u.name)} className="p-1 text-gray-400 hover:text-red-600">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

