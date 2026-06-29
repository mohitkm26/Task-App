export type ExtractedTask = {
  actionable: boolean; title: string; description?: string; requester?: string; company?: string;
  dueDate?: string; expectedHours?: number; suggestedOwnerEmail?: string; suggestedProject?: string;
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'; urgency?: string; source: 'EMAIL' | 'SLACK' | 'MANUAL';
};
export function validateExtractedTask(value: ExtractedTask): ExtractedTask {
  if (!value.title?.trim()) throw new Error('Extracted task title is required');
  if (!['CRITICAL','HIGH','MEDIUM','LOW'].includes(value.priority)) throw new Error('Invalid priority');
  if (!['EMAIL','SLACK','MANUAL'].includes(value.source)) throw new Error('Invalid source');
  return value;
}
export function heuristicPriority(text: string): ExtractedTask['priority'] {
  const value = text.toLowerCase();
  if (/(asap|urgent|critical|escalation|compliance|government filing|board|investor)/.test(value)) return 'CRITICAL';
  if (/(today|tomorrow|deadline|customer|revenue)/.test(value)) return 'HIGH';
  if (/(please|follow up|review|prepare)/.test(value)) return 'MEDIUM';
  return 'LOW';
}
export function buildTaskExtractionPrompt(source: 'EMAIL'|'SLACK', content: string): string {
  return `Classify the ${source} message and return strict JSON matching the ExtractedTask schema. Identify actionable work, owners, dates, priority, urgency, project, and whether it is FYI/waiting/completed/follow-up.\n\nCONTENT:\n${content}`;
}
