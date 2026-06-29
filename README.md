# AI Task Platform

Production-oriented scaffold for an AI-powered, multi-tenant task and project management SaaS.

## What is included
- Next.js web shell with AI-first dashboard positioning.
- TypeScript API modules for tenant scoping, task creation, and AI extraction helpers.
- Prisma PostgreSQL schema for tenants, users, projects, initiatives, tasks, comments, attachments, integrations, reminders, notifications, audit logs, subscriptions, and feature flags.
- Docker Compose for PostgreSQL and Redis.
- CI workflow for install, typecheck, and tests.
- Architecture and AI prompt documentation.

## Quick start
```bash
docker compose up -d postgres redis
npm install
npm run typecheck --workspaces --if-present
npm --workspace apps/api run build
npm --workspace apps/api run test
```
