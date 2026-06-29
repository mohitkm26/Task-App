export type Role = 'SUPER_ADMIN' | 'TENANT_ADMIN' | 'MANAGER' | 'EMPLOYEE' | 'VIEWER';
export type TaskPriority = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'WAITING' | 'BLOCKED' | 'COMPLETED' | 'CANCELLED' | 'REOPENED';
export const tenantScopedModels = ['Project','Initiative','Task','Comment','Attachment','Notification','Integration','AuditLog'] as const;
