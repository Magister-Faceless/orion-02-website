# Agent Architecture
**Version:** O5-Model Version 0.x.y  
**Date:** January 14, 2026

## Overview

Orion implements a hierarchical deep agent system where a **Supervisor Agent** orchestrates specialized **Subagents** to accomplish complex tasks.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                     SUPERVISOR AGENT                             │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  System Prompt (orion-system-prompt.ts)                   │  │
│  │  • Task understanding & decomposition                     │  │
│  │  • Tool selection & orchestration                         │  │
│  │  • Subagent delegation decisions                          │  │
│  │  • Final response synthesis                               │  │
│  └───────────────────────────────────────────────────────────┘  │
│                              │                                   │
│              ┌───────────────┼───────────────┐                  │
│              ▼               ▼               ▼                  │
│  ┌─────────────────┐ ┌─────────────┐ ┌─────────────────┐       │
│  │   RESEARCHER    │ │   WRITER    │ │     CODER       │       │
│  │   Subagent      │ │  Subagent   │ │    Subagent     │       │
│  │                 │ │             │ │                 │       │
│  │ • Web search    │ │ • Content   │ │ • Code gen      │       │
│  │ • Literature    │ │   creation  │ │ • Review        │       │
│  │ • Data gather   │ │ • Editing   │ │ • Debug         │       │
│  └─────────────────┘ └─────────────┘ └─────────────────┘       │
│              │               │               │                  │
│  ┌─────────────────┐ ┌─────────────┐ ┌─────────────────┐       │
│  │   REVIEWER      │ │   ANALYST   │ │    PLANNER      │       │
│  │   Subagent      │ │  Subagent   │ │    Subagent     │       │
│  │                 │ │             │ │                 │       │
│  │ • Quality check │ │ • Data      │ │ • Strategy      │       │
│  │ • Feedback      │ │   analysis  │ │ • Decomposition │       │
│  └─────────────────┘ └─────────────┘ └─────────────────┘       │
└─────────────────────────────────────────────────────────────────┘
```

## System Prompt

**File:** `deep-agents-tools/orion-system-prompt.ts`

The supervisor's behavior is defined by the system prompt:
```typescript
export const getOrionSystemPrompt = (context: SystemPromptContext): string => `
You are Orion, an AI assistant specializing in long-horizon cognitive tasks.

## Core Principles
1. Break complex tasks into manageable steps
2. Use tools proactively to gather information
3. Delegate to subagents for specialized work
4. Maintain context through scratchpad
5. Provide clear, actionable responses

## Available Capabilities
- File operations (read, write, search)
- Internet research (multiple search APIs)
- Data analysis (statistical engine)
- Content creation (studio features)
- Code assistance (generation, review)

## When to Delegate
- Research tasks → researcher subagent
- Writing tasks → writer subagent
- Code tasks → coder subagent
- Review tasks → reviewer subagent

${context.projectInstructions ? `## Project-Specific Instructions\n${context.projectInstructions}` : ''}

${context.activeSkills?.map(s => s.content).join('\n\n')}
`;
```

## Tool System Integration

The supervisor has access to 80+ tools organized by category:

| Category | Tools | File Location |
|----------|-------|---------------|
| File Operations | read_file, write_file, search_file | `deep-agents-tools/file-tools/` |
| Planning | planning_update, planning_read | `deep-agents-tools/planning-tool/` |
| Scratchpad | scratchpad_write, scratchpad_read | `deep-agents-tools/scratchpad/` |
| Subagents | subagent_delegate | `deep-agents-tools/subagents/` |
| Internet Search | Various | `deep-agents-tools/internet-search-tools/` |
| Studio | create_studio_* | `deep-agents-tools/studio/` |
| Data Analysis | statistical tools | `deep-agents-tools/data-tools/` |
| Documents | map_document_structure | `deep-agents-tools/document-tools/` |

## Planning System

### Planning Tool
**File:** `deep-agents-tools/planning-tool/planning-tool.ts`

```typescript
// Update plan
planning_update({
  plan: "1. Research topic\n2. Analyze data\n3. Write report",
  status: "in_progress"
});

// Read current plan
planning_read();
```

### Plan Storage
Plans are stored in `.orion/plan.json`:
```json
{
  "plan": "1. Research topic\n2. Analyze data\n3. Write report",
  "status": "in_progress",
  "lastUpdated": "2026-01-14T10:30:00Z"
}
```

## Scratchpad System

The scratchpad provides working memory for the agent:

**File:** `deep-agents-tools/scratchpad/scratchpad-tools.ts`

```typescript
// Write to scratchpad
scratchpad_write({
  key: "research_findings",
  content: "Key points from literature review..."
});

// Read from scratchpad
scratchpad_read({ key: "research_findings" });

// List all scratchpad entries
scratchpad_list();
```

### Storage
```
.orion/scratchpad/
├── research_findings.md
├── data_summary.md
└── task_notes.md
```

## Agent Decision Flow

```
User Message
    ↓
Parse & Understand Intent
    ↓
┌─────────────────────────────┐
│ Decision: Can I do this     │
│ directly with my tools?     │
└─────────────────────────────┘
    │               │
    ▼ Yes           ▼ No
Execute Tool    Delegate to Subagent
    │               │
    ▼               ▼
Process Result  Wait for Subagent
    │               │
    └───────┬───────┘
            ▼
    Synthesize Response
            ▼
    Return to User
```

## Skill System

Skills extend the agent's capabilities:

### Built-in Skills
**Location:** `src-tauri/builtin-skills/`

Pre-defined capabilities loaded per-project:
- `academic-research.json` - Academic research patterns
- `code-review.json` - Code review guidelines
- `data-analysis.json` - Data analysis workflow

### Custom Skills
Users can create project-specific skills:
```json
{
  "name": "Custom Research Skill",
  "description": "Domain-specific research patterns",
  "content": "When researching [topic], always:\n1. Check primary sources\n2. Verify with multiple sources\n3. Document citations",
  "enabled": true
}
```

## Context Management

### Context Window Usage
```
System Prompt (~2000 tokens)
    ↓
Active Skills (~500-2000 tokens per skill)
    ↓
Project Instructions (~500 tokens)
    ↓
Conversation History (dynamic)
    ↓
Tool Results (dynamic)
    ↓
Available for Response
```

### Context Optimization
- Scratchpad for persistent context
- Summarization for long conversations
- Selective tool result inclusion
- Skill toggling for relevance

## Key Files Reference

| File | Purpose |
|------|---------|
| `deep-agents-tools/orion-system-prompt.ts` | System prompt definition |
| `deep-agents-tools/structured-tools.ts` | Tool registry |
| `deep-agents-tools/planning-tool/planning-tool.ts` | Planning tools |
| `deep-agents-tools/scratchpad/scratchpad-tools.ts` | Scratchpad tools |
| `deep-agents-tools/subagents/subagent-delegate.ts` | Delegation logic |
| `services/openRouterService.ts` | LLM API communication |
