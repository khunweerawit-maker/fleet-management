# Fleet Management System — Setup Guide

## 1. Environment Variables

Copy `.env` and fill in real values:

```env
DATABASE_URL="postgresql://user:pass@host/db?sslmode=require"
NEXTAUTH_SECRET="generate-with: openssl rand -base64 32"
NEXTAUTH_URL="https://your-domain.vercel.app"
CRON_SECRET="any-random-string-for-cron-security"
```

On **Vercel**: add all 4 vars under Project → Settings → Environment Variables.

## 2. Database Migration

```bash
# Push schema to Vercel Postgres (Neon)
npx prisma db push

# Or for proper migrations
npm run db:migrate

# Seed sample data (4 users + 3 vehicles + work orders + fuel records)
npm run db:seed
```

## 3. Default Login Accounts (after seed)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@fleet.com | admin1234 |
| Maintenance | tech@fleet.com | tech1234 |
| Manager | manager@fleet.com | manager1234 |
| Driver | driver@fleet.com | driver1234 |

## 4. Local Development

```bash
npm run dev       # http://localhost:3000
npm run db:studio # Prisma Studio GUI
```

## 5. Vercel Deployment

1. Push to GitHub
2. Import repo in Vercel
3. Add environment variables
4. Enable **Vercel Cron Jobs** (auto-detected from `vercel.json`)
   - Cron runs daily at 07:00 Bangkok (00:00 UTC)
   - Generates PM due / document expiry / repair overdue alerts

## 6. Project Structure

```
src/
  app/
    api/              # API Routes (REST)
      auth/           # NextAuth handler
      vehicles/       # CRUD
      work-orders/    # CRUD
      fuel/           # CRUD + bulk import
      alerts/         # Read + mark read
      users/          # Admin only
      cron/           # Vercel Cron — auto alerts
    dashboard/        # Main dashboard
    vehicles/         # List, detail, new, edit
    work-orders/      # List (table+kanban), detail, new
    fuel/             # Entry form, CSV import, efficiency
    notifications/    # Notification center
    reports/          # Monthly reports + Excel export
    admin/
      users/          # User management (Admin only)
      settings/       # System settings (Admin only)
    login/            # Login page
  components/
    layout/           # Sidebar, Topbar, AppLayout
    ui/               # Badge, Button, Card, Input
  lib/
    auth.ts           # NextAuth config
    prisma.ts         # Prisma client singleton (Neon adapter)
    utils.ts          # formatCurrency, formatDate, etc.
  generated/
    prisma/           # Auto-generated Prisma client
prisma/
  schema.prisma       # Database schema (8 models)
  seed.ts             # Sample data
```
