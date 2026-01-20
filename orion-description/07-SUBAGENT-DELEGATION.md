# Subagent Delegation
**Version:** O5-Model Version 0.x.y  
**Date:** January 14, 2026

## Overview

The subagent system allows the Supervisor to delegate specialized tasks to focused agents with limited, task-appropriate tool sets.

## Subagent Types

| Type | Purpose | Typical Tools |
|------|---------|---------------|
| **researcher** | Information gathering | search tools, read_file |
| **writer** | Content creation | write_file, studio tools |
| **coder** | Code generation/review | file tools, code tools |
| **reviewer** | Quality assurance | read_file, analysis tools |
| **analyst** | Data analysis | data tools, visualization |

## Delegation Flow

```
Supervisor identifies delegation need
    ↓
Calls subagent_delegate tool
    ↓
SubagentFactory creates subagent
    ↓
Subagent receives:
  • Task description
  • Filtered tool set
  • Context from supervisor
    ↓
Subagent executes (may use tools multiple times)
    ↓
Subagent returns result to supervisor
    ↓
Supervisor synthesizes into response
```

## Delegation Tool

**File:** `deep-agents-tools/subagents/subagent-delegate.ts`

```typescript
export const subagentDelegateTool = {
  type: 'function',
  function: {
    name: 'subagent_delegate',
    description: 'Delegate a task to a specialized subagent',
    parameters: {
      type: 'object',
      properties: {
        type: {
          type: 'string',
          enum: ['researcher', 'writer', 'coder', 'reviewer', 'analyst'],
          description: 'Type of subagent to use'
        },
        task: {
          type: 'string',
          description: 'Detailed task description for the subagent'
        },
        context: {
          type: 'string',
          description: 'Relevant context from the conversation'
        }
      },
      required: ['type', 'task']
    }
  }
};
```

## Subagent Factory

**File:** `deep-agents-tools/subagents/subagent-factory-enhanced.ts`

Creates and configures subagents:
```typescript
export class SubagentFactory {
  static createSubagent(
    type: SubagentType,
    projectPath: string,
    settings: Settings
  ): Subagent {
    const tools = this.getToolsForType(type);
    const systemPrompt = this.getSystemPromptForType(type);
    
    return new Subagent({
      type,
      tools,
      systemPrompt,
      projectPath,
      settings
    });
  }
  
  private static getToolsForType(type: SubagentType): Tool[] {
    switch (type) {
      case 'researcher':
        return [
          ...searchTools,      // All search tools
          readFileTool,        // Read files
          scratchpadWriteTool, // Save findings
        ];
      case 'writer':
        return [
          readFileTool,
          writeFileTool,
          ...studioTools,
        ];
      case 'coder':
        return [
          readFileTool,
          writeFileTool,
          searchFileTool,
          ...codeTools,
        ];
      // ... other types
    }
  }
}
```

## UI Integration

### SubagentRunner Component
**File:** `components/SubagentRunner.tsx`

Displays subagent execution:
```typescript
const roleColors: Record<string, string> = {
  researcher: 'bg-blue-500/20 text-blue-400',
  writer: 'bg-green-500/20 text-green-400',
  coder: 'bg-purple-500/20 text-purple-400',
  reviewer: 'bg-orange-500/20 text-orange-400',
  analyst: 'bg-cyan-500/20 text-cyan-400',
};

// Shows:
// - Subagent type badge
// - Task description
// - Tool calls made
// - Progress indicator
// - Final result
```

### Subagents Tab
**File:** `components/SubagentsView.tsx`

Dedicated view for monitoring subagent activity:
- Active subagent display
- Tool call history
- Result preview
- Error handling

## Subagent Prompts

Each subagent type has a specialized system prompt:

### Researcher Prompt
```
You are a research subagent focused on gathering accurate information.

Your task: [delegated task]

Guidelines:
- Use search tools to find relevant information
- Verify facts from multiple sources
- Save key findings to scratchpad
- Return a summary of findings

Available tools: [filtered list]
```

### Writer Prompt
```
You are a writing subagent focused on content creation.

Your task: [delegated task]

Guidelines:
- Read existing content for context
- Create well-structured content
- Follow project style guidelines
- Save output to appropriate location

Available tools: [filtered list]
```

## Error Handling

### Timeout
Subagents have execution limits:
```typescript
const SUBAGENT_TIMEOUT = 5 * 60 * 1000; // 5 minutes

const executeWithTimeout = async (subagent, task) => {
  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new Error('Subagent timeout')), SUBAGENT_TIMEOUT);
  });
  
  return Promise.race([subagent.execute(task), timeoutPromise]);
};
```

### Tool Failures
```typescript
// Subagents handle tool failures gracefully
try {
  result = await tool.handler(args);
} catch (error) {
  // Log error, continue with partial results
  return {
    success: false,
    error: error.message,
    partialResults: collectedData
  };
}
```

## Best Practices

### When to Delegate
- **DO**: Complex research requiring multiple searches
- **DO**: Content creation with specific format requirements
- **DO**: Code review needing systematic analysis
- **DON'T**: Simple questions answerable directly
- **DON'T**: Tasks requiring user interaction

### Task Description Quality
Good task:
```
Research recent developments in quantum computing error correction.
Focus on papers from 2024-2025. Find at least 3 key approaches.
Save findings to scratchpad under "quantum_research".
```

Poor task:
```
Look up quantum computing.
```

## Key Files Reference

| File | Purpose |
|------|---------|
| `deep-agents-tools/subagents/subagent-delegate.ts` | Delegation tool |
| `deep-agents-tools/subagents/subagent-factory-enhanced.ts` | Subagent creation |
| `deep-agents-tools/subagents/subagent-prompts.ts` | System prompts |
| `components/SubagentRunner.tsx` | UI component |
| `components/SubagentsView.tsx` | Subagents tab |
