import { TenantContext, scopedWhere } from '../tenancy/tenant-context';
import { ExtractedTask } from '../ai/task-extraction';
export interface TaskRecord extends ExtractedTask { id: string; tenantId: string; status: string; createdById: string; sourceUrl?: string; }
export class TaskService {
  constructor(private readonly repository: { create(data: TaskRecord): Promise<TaskRecord>; findMany(where: Record<string, unknown>): Promise<TaskRecord[]> }) {}
  async createFromAi(ctx: TenantContext, extracted: ExtractedTask, sourceUrl?: string): Promise<TaskRecord | null> {
    if (!extracted.actionable) return null;
    return this.repository.create({ ...extracted, id: crypto.randomUUID(), tenantId: ctx.tenantId, createdById: ctx.userId, status: 'TODO', sourceUrl });
  }
  async list(ctx: TenantContext): Promise<TaskRecord[]> { return this.repository.findMany(scopedWhere(ctx)); }
}
