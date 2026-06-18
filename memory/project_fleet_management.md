---
name: project-fleet-management
description: Fleet Management System — Next.js 16 + Prisma 7 + NextAuth v4 + Tailwind. Full codebase built from scratch.
metadata:
  type: project
---

Full fleet management web app built at C:\Users\WeeRaWit\OneDrive\เดสก์ท็อป\fleet-management

**Why:** User requested a complete fleet management system with RBAC, vehicle CRUD, work orders, fuel tracking, alerts, and reports.

**Key technical decisions:**
- Prisma 7.x with `output = "../src/generated/prisma"` — imports from `@/generated/prisma` NOT `@prisma/client`
- Prisma 7 requires `@prisma/adapter-neon` + `@neondatabase/serverless` — passed as `adapter` to PrismaClient constructor
- NextAuth v4 (not v5/beta) with credentials provider + JWT strategy
- Next.js 16 renamed `middleware.ts` → `proxy.ts` (src/proxy.ts)
- Vercel Cron: `/api/cron/generate-alerts` runs daily, protected by `CRON_SECRET` header

**How to apply:** When continuing this project, remember the generated Prisma path and adapter setup.
