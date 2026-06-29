# AI-Powered Multi-Tenant Task Platform Architecture

## Product Scope
The platform is a SaaS workspace for tenants, users, projects, initiatives, tasks, reminders, integrations, audit trails, and AI-generated work extraction from Gmail and Slack.

## System Architecture
- **Web app:** Next.js App Router, TypeScript, Tailwind, shadcn/ui-ready component structure.
- **API:** Node.js TypeScript service organized around tenancy, auth, tasks, integrations, AI, notifications, and jobs.
- **Database:** PostgreSQL with Prisma, tenant identifiers on all tenant-owned records, and composite indexes for tenant-scoped queries.
- **Queue:** BullMQ on Redis for Gmail sync, Slack sync, AI extraction, reminders, notifications, recurring task generation, and digest jobs.
- **Storage:** S3-compatible object storage for attachments with tenant-prefixed storage keys.
- **AI:** OpenAI-backed extraction pipeline with deterministic schemas, human override, prompt versioning, metadata capture, and future vector/RAG support.

## Tenant Isolation
Every request resolves a `TenantContext` from the authenticated user, selected business, and membership. Repository access must inject `tenantId` into every tenant-owned query. Cross-tenant super-admin views use explicit privileged code paths and audit logging.

## AI Workflow
1. Gmail or Slack webhook/sync job stores source metadata.
2. Queue dispatches an AI extraction job.
3. Prompt asks for actionable classification, task fields, priority, due date, owner, and project suggestions.
4. Response is validated with a strict schema.
5. Non-actionable items are stored as AI metadata; actionable items create draft or confirmed tasks based on tenant policy.
6. Reminder and notification jobs are scheduled.

## Background Jobs
- `gmail.sync`: fetch new threads and enqueue extraction.
- `slack.sync`: fetch selected channel messages and enqueue extraction.
- `ai.extractTask`: call LLM, validate JSON, create task.
- `reminders.dispatch`: send due, same-day, overdue, and manual reminders.
- `tasks.recur`: create the next recurring occurrence after completion.
- `digests.daily` and `digests.weekly`: summarize user and tenant work.

## API Specification
All tenant APIs require JWT auth and `X-Tenant-Id`.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/tenants` | List businesses available to current user |
| POST | `/api/tenants` | Create tenant/business |
| GET | `/api/tasks` | List tenant-scoped tasks |
| POST | `/api/tasks` | Create manual task |
| POST | `/api/tasks/from-ai` | Create task from validated extraction |
| PATCH | `/api/tasks/:id` | Update title, status, owner, dates, priority |
| POST | `/api/tasks/:id/comments` | Add rich comment |
| POST | `/api/integrations/gmail/connect` | Start Gmail OAuth |
| POST | `/api/integrations/slack/connect` | Start Slack OAuth |
| POST | `/api/search` | Natural language task/project search |
| GET | `/api/admin/tenants` | Super-admin tenant overview |

## ER Diagram
```mermaid
erDiagram
  Tenant ||--o{ TenantUser : has
  User ||--o{ TenantUser : joins
  Tenant ||--o{ Project : owns
  Tenant ||--o{ Initiative : owns
  Project ||--o{ Task : contains
  Initiative ||--o{ Task : contains
  Initiative ||--o{ InitiativeProject : links
  Project ||--o{ InitiativeProject : links
  Task ||--o{ Comment : has
  Task ||--o{ Attachment : has
  Task ||--o{ ReminderRule : schedules
  Tenant ||--o{ Integration : connects
  Tenant ||--o{ AuditLog : records
  Tenant ||--|| Subscription : bills
```

## Deployment
Use separate web, API, worker, PostgreSQL, Redis, and object-storage services. Deploy web to Netlify/Vercel, API and workers to containers, and managed PostgreSQL/Redis in production. All secrets come from environment variables.

## Local Development
1. `docker compose up -d postgres redis`
2. `npm install`
3. `DATABASE_URL=postgresql://taskapp:taskapp@localhost:5432/taskapp npm --workspace apps/api run typecheck`
4. `npm run typecheck --workspaces --if-present`

## Production Guide
- Enforce HTTPS, secure cookies, JWT rotation, encrypted integration tokens, and least-privilege OAuth scopes.
- Run Prisma migrations in CI/CD before API rollout.
- Configure queue concurrency per tenant and rate limit AI/provider APIs.
- Enable backups, PITR, audit log retention, and alerting for failed sync/reminder jobs.
