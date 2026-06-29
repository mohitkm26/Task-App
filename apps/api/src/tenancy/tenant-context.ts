export interface TenantContext { tenantId: string; userId: string; roles: string[]; }
export function requireTenant(ctx: Partial<TenantContext>): TenantContext {
  if (!ctx.tenantId || !ctx.userId) throw new Error('Tenant and user context are required');
  return { tenantId: ctx.tenantId, userId: ctx.userId, roles: ctx.roles ?? [] };
}
export function scopedWhere<T extends Record<string, unknown>>(ctx: TenantContext, where?: T): T & { tenantId: string } {
  return { ...(where ?? {}), tenantId: ctx.tenantId } as T & { tenantId: string };
}
