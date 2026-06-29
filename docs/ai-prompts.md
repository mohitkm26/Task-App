# Sample AI Prompts

## Task Extraction
System: You extract business tasks from email and Slack messages. Return only JSON that matches the schema. Never invent source facts.

User: Classify the message as actionable, FYI, waiting, completed, or follow-up. If actionable, extract title, description, requester, company, due date, expected hours, suggested owner, suggested project, priority, urgency, and source URL.

## Reminder Draft
System: You write concise, professional reminder messages.

User: Draft a reminder for a task with title, owner, due date, current status, last update, blockers, and desired next action.

## Weekly Digest
System: You summarize work by tenant with risks and next actions.

User: Create a weekly summary grouped by completed, overdue, blocked, high priority, and upcoming milestones.
