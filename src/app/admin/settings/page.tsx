import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AppLayout } from "@/components/layout/app-layout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default async function AdminSettingsPage() {
  const session = await getServerSession(authOptions);
  if (session?.user?.role !== "admin") redirect("/dashboard");

  return (
    <AppLayout title="ตั้งค่าระบบ">
      <div className="space-y-6 max-w-2xl">
        <Card>
          <CardHeader><CardTitle>การแจ้งเตือน PM</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <p className="text-sm font-medium text-gray-900">แจ้งเตือนล่วงหน้า (วัน)</p>
                <p className="text-xs text-gray-500">จำนวนวันก่อนครบรอบ PM ที่จะแสดงการแจ้งเตือนสีเหลือง</p>
              </div>
              <input type="number" defaultValue={30} min={1} className="w-20 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-center" />
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div>
                <p className="text-sm font-medium text-gray-900">แจ้งเตือนด่วน (วัน)</p>
                <p className="text-xs text-gray-500">จำนวนวันก่อนครบรอบที่จะแสดงการแจ้งเตือนสีแดง</p>
              </div>
              <input type="number" defaultValue={7} min={1} className="w-20 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-center" />
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium text-gray-900">แจ้งเตือนล่วงหน้า (กม.)</p>
                <p className="text-xs text-gray-500">จำนวนกิโลเมตรก่อนครบรอบ PM ที่จะแสดงการแจ้งเตือน</p>
              </div>
              <input type="number" defaultValue={2000} min={100} step={100} className="w-24 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-center" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>การแจ้งเตือนเอกสาร</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium text-gray-900">แจ้งเตือนก่อนเอกสารหมดอายุ</p>
                <p className="text-xs text-gray-500">จำนวนวันก่อนหมดอายุที่จะเริ่มแจ้งเตือน</p>
              </div>
              <input type="number" defaultValue={30} min={1} className="w-20 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-center" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>ระบบ Cron Job</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-3">
              ระบบใช้ Vercel Cron Job รันตรวจสอบทุกวันเวลา 07:00 น. (UTC+7) เพื่อ generate การแจ้งเตือนอัตโนมัติ
            </p>
            <div className="rounded-lg bg-gray-50 border border-gray-200 px-4 py-3">
              <p className="text-xs font-mono text-gray-600">GET /api/cron/generate-alerts</p>
              <p className="text-xs text-gray-500 mt-1">Schedule: 0 0 * * * (UTC) = 07:00 Bangkok</p>
            </div>
            <p className="text-xs text-gray-400 mt-3">ตั้งค่า CRON_SECRET ใน Vercel Environment Variables เพื่อรักษาความปลอดภัย</p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
