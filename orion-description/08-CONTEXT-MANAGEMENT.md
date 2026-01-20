# Context Management
**Version:** O5-Model Version 0.x.y  
**Date:** January 14, 2026

## Overview

Context management is critical for maintaining coherent long-horizon conversations within LLM context window limits.

## Context Sources

```
┌─────────────────────────────────────────────────────────────────┐
│                    CONTEXT COMPOSITION                           │
├─────────────────────────────────────────────────────────────────┤
│  Static Context (loaded once)                                    │
│  ├── System Prompt (~2,000 tokens)                              │
│  ├── Active Skills (variable, 500-5,000 tokens)                 │
│  └── Project Instructions (~500 tokens)                         │
├─────────────────────────────────────────────────────────────────┤
│  Dynamic Context (changes per message)                          │
│  ├── Conversation History (managed)                             │
│  ├── Scratchpad References (on-demand)                          │
│  └── Tool Results (immediate)                                   │
└─────────────────────────────────────────────────────────────────┘
```

## Scratchpad System

### Purpose
Persistent working memory that survives context truncation.

### Tools
**File:** `deep-agents-tools/scratchpad/scratchpad-tools.ts`

```typescript
// Write to scratchpad
scratchpad_write({
  key: "research_summary",
  content: "Key findings from analysis..."
});

// Read specific entry
scratchpad_read({ key: "research_summary" });

// List all entries
scratchpad_list();

// Clear entry
scratchpad_clear({ key: "research_summary" });
```

### Storage Structure
```
.orion/scratchpad/
├── research_summary.md
├── task_plan.md
├── data_notes.md
└── _index.json    # Metadata about entries
```

### Usage Pattern
```
User asks complex question
    ↓
Agent breaks into sub-tasks
    ↓
For each sub-task:
    Execute tools → Save findings to scratchpad
    ↓
Read all scratchpad entries
    ↓
Synthesize final response
```

## Conversation History Management

### Persistence
**File:** `services/chatPersistenceService.ts`

```typescript
class ChatPersistenceService {
  async saveMessages(projectPath: string, messages: ChatMessage[]): Promise<void> {
    const chatPath = `${projectPath}/.orion/chat.json`;
    await invoke('write_project_file', {
      projectRoot: projectPath,
      relativePath: '.orion/chat.json',
      content: JSON.stringify(messages, null, 2)
    });
  }
  
  async loadMessages(projectPath: string): Promise<ChatMessage[]> {
    try {
      const content = await invoke('read_project_file', {
        projectRoot: projectPath,
        relativePath: '.orion/chat.json'
      });
      return JSON.parse(content);
    } catch {
      return [];
    }
  }
}
```

### Context Truncation
When conversation exceeds context limits:
1. Preserve system prompt (always included)
2. Keep recent N messages
3. Summarize older messages
4. Reference scratchpad for persistent context

## Project Instructions

### Purpose
User-defined rules that take precedence over default behaviors.

### Storage
```
.orion/instructions.md
```

### Format
```markdown
# Project Instructions

## Code Style
- Use TypeScript strict mode
- Prefer functional components
- Document all public APIs

## Research Guidelines
- Always cite sources
- Prefer peer-reviewed papers
- Check publication date (prefer recent)

## Custom Rules
- Never modify files in /vendor/
- Run tests before committing
```

### Loading
**File:** `services/instructionsService.ts`

```typescript
export const loadProjectInstructions = async (
  projectPath: string
): Promise<ProjectInstructions | null> => {
  try {
    const content = await invoke('read_project_file', {
      projectRoot: projectPath,
      relativePath: '.orion/instructions.md'
    });
    
    return {
      projectPath,
      content,
      enabled: true,
      lastModified: Date.now()
    };
  } catch {
    return null;
  }
};
```

## Skill Context

### Skill Loading
**File:** `deep-agents-tools/agent-skills/skill-loader.ts`

```typescript
export const loadActiveSkills = async (
  projectPath: string
): Promise<Skill[]> => {
  const skills: Skill[] = [];
  
  // Load built-in skills
  const builtinSkills = await loadBuiltinSkills(projectPath);
  
  // Load custom skills
  const customSkills = await loadCustomSkills(projectPath);
  
  // Filter to enabled only
  return [...builtinSkills, ...customSkills].filter(s => s.enabled);
};
```

### Skill Injection
Skills are injected into the system prompt:
```typescript
const buildSystemPrompt = (context: PromptContext) => {
  let prompt = BASE_SYSTEM_PROMPT;
  
  // Add project instructions
  if (context.instructions?.enabled) {
    prompt += `\n\n## Project Instructions\n${context.instructions.content}`;
  }
  
  // Add active skills
  for (const skill of context.activeSkills) {
    prompt += `\n\n## Skill: ${skill.name}\n${skill.content}`;
  }
  
  return prompt;
};
```

## Context Window Optimization

### Token Estimation
```typescript
// Rough estimation: 1 token ≈ 4 characters
const estimateTokens = (text: string): number => {
  return Math.ceil(text.length / 4);
};
```

### Priority-Based Truncation
```typescript
const buildMessageContext = (
  messages: ChatMessage[],
  maxTokens: number
): ChatMessage[] => {
  const result: ChatMessage[] = [];
  let usedTokens = 0;
  
  // Always include recent messages (reverse order)
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i];
    const tokens = estimateTokens(msg.content || '');
    
    if (usedTokens + tokens > maxTokens) break;
    
    result.unshift(msg);
    usedTokens += tokens;
  }
  
  return result;
};
```

## Best Practices

### For Long Tasks
1. Use scratchpad liberally for intermediate results
2. Break work into phases with clear checkpoints
3. Reference scratchpad entries in responses
4. Clear unused scratchpad entries when done

### For Research Tasks
1. Save search results to scratchpad immediately
2. Organize by topic/source
3. Include source URLs in entries
4. Summarize before final synthesis

### For Code Tasks
1. Save code snippets to scratchpad before modification
2. Track changes in scratchpad
3. Document reasoning for decisions
4. Clean up after task completion

## Key Files Reference

| File | Purpose |
|------|---------|
| `deep-agents-tools/scratchpad/scratchpad-tools.ts` | Scratchpad tools |
| `deep-agents-tools/context-management/context-builder.ts` | Context assembly |
| `services/chatPersistenceService.ts` | Message persistence |
| `services/instructionsService.ts` | Instructions loading |
| `deep-agents-tools/agent-skills/skill-loader.ts` | Skill loading |
