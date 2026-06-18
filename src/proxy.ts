import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import type { Role } from "@/generated/prisma";

const roleRoutes: Record<string, Role[]> = {
  "/admin": ["admin"],
  "/reports": ["admin", "manager"],
  "/fuel": ["admin", "maintenance", "manager"],
  "/work-orders": ["admin", "maintenance", "manager"],
  "/notifications": ["admin", "maintenance", "manager", "driver"],
  "/vehicles": ["admin", "maintenance", "manager", "driver"],
  "/dashboard": ["admin", "maintenance", "manager", "driver"],
};

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const role = token?.role as Role | undefined;
    const path = req.nextUrl.pathname;

    for (const [route, allowed] of Object.entries(roleRoutes)) {
      if (path.startsWith(route) && role && !allowed.includes(role)) {
        return NextResponse.redirect(new URL("/dashboard", req.url));
      }
    }
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: ["/dashboard/:path*", "/vehicles/:path*", "/work-orders/:path*", "/fuel/:path*", "/notifications/:path*", "/reports/:path*", "/admin/:path*"],
};

