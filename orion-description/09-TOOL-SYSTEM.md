# Tool System
**Version:** O5-Model Version 0.x.y  
**Date:** January 14, 2026

## Overview

Orion's tool system provides 80+ specialized tools organized by category. Tools follow a declarative schema that LLMs can invoke.

## Tool Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      TOOL SYSTEM                                 │
├─────────────────────────────────────────────────────────────────┤
│  Tool Declaration (JSON Schema)                                  │
│  ├── name: string                                               │
│  ├── description: string                                        │
│  └── parameters: { type, properties, required }                 │
├─────────────────────────────────────────────────────────────────┤
│  Tool Handler (Async Function)                                  │
│  └── (args) => Promise<string | object>                         │
├─────────────────────────────────────────────────────────────────┤
│  Tool Registry (structured-tools.ts)                            │
│  └── Map<toolName, { declaration, handler }>                    │
└─────────────────────────────────────────────────────────────────┘
```

## Tool Categories

### File Operations
**Location:** `deep-agents-tools/file-tools/`

| Tool | Purpose |
|------|---------|
| `read_file` | Read file contents |
| `write_file` | Write/create files |
| `search_file` | Search files by pattern |
| `list_directory` | List directory contents |
| `delete_file` | Remove files |

### Planning
**Location:** `deep-agents-tools/planning-tool/`

| Tool | Purpose |
|------|---------|
| `planning_update` | Update task plan |
| `planning_read` | Read current plan |

### Scratchpad
**Location:** `deep-agents-tools/scratchpad/`

| Tool | Purpose |
|------|---------|
| `scratchpad_write` | Save working notes |
| `scratchpad_read` | Retrieve notes |
| `scratchpad_list` | List all entries |
| `scratchpad_clear` | Remove entry |

### Internet Search
**Location:** `deep-agents-tools/internet-search-tools/`

| Tool | API | Purpose |
|------|-----|---------|
| `serp_search` | SerpAPI | Google Search |
| `serp_scholar_search` | SerpAPI | Google Scholar |
| `tavily_search` | Tavily | Web Search |
| `perplexity_search` | Perplexity | AI Search |
| `openalex_search_works` | OpenAlex | Academic papers |
| `semantic_scholar_search` | Semantic Scholar | AI papers |
| `crossref_search` | Crossref | DOI lookup |
| `arxiv_search` | arXiv | Preprints |

### Data Analysis
**Location:** `deep-agents-tools/data-tools/`

| Tool | Purpose |
|------|---------|
| `run_statistical_analysis` | Execute Rust statistics |
| `import_data` | Load data files |
| `export_data` | Save analysis results |

### Machine Learning
**Location:** `deep-agents-tools/ml-tools/`

| Tool | Purpose |
|------|---------|
| `train_model` | Train ML model |
| `predict` | Make predictions |
| `evaluate_model` | Model metrics |

### Studio
**Location:** `deep-agents-tools/studio/`

| Tool | Purpose |
|------|---------|
| `create_slides` | Generate presentation |
| `create_mindmap` | Generate mind map |
| `create_chart` | Generate chart |
| `create_cornell_notes` | Generate Cornell notes |
| `create_quiz` | Generate quiz |

### Document Processing
**Location:** `deep-agents-tools/document-tools/`

| Tool | Purpose |
|------|---------|
| `map_document_structure` | Analyze large documents |
| `extract_text` | Extract text from documents |

### Subagents
**Location:** `deep-agents-tools/subagents/`

| Tool | Purpose |
|------|---------|
| `subagent_delegate` | Delegate to subagent |

## Tool Declaration Format

```typescript
// types.ts
interface ToolDeclaration {
  type: 'function';
  function: {
    name: string;
    description: string;
    parameters: {
      type: 'object';
      properties: Record<string, ToolParameterProperty>;
      required?: string[];
    };
  };
}
```

### Example Declaration
```typescript
export const readFileTool: ToolDeclaration = {
  type: 'function',
  function: {
    name: 'read_file',
    description: 'Read the contents of a file. Returns the file content as text.',
    parameters: {
      type: 'object',
      properties: {
        path: {
          type: 'string',
          description: 'Relative path to the file from project root'
        },
        encoding: {
          type: 'string',
          enum: ['utf-8', 'base64'],
          description: 'File encoding (default: utf-8)'
        }
      },
      required: ['path']
    }
  }
};
```

## Tool Handler Implementation

```typescript
// deep-agents-tools/file-tools/read-file.ts
export const createReadFileHandler = (projectPath: string) => {
  return async ({ path, encoding = 'utf-8' }: ReadFileArgs): Promise<string> => {
    try {
      const content = await invoke<string>('read_project_file', {
        projectRoot: projectPath,
        relativePath: path
      });
      
      return content;
    } catch (error) {
      return JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Failed to read file'
      });
    }
  };
};
```

## Tool Registry

**File:** `deep-agents-tools/structured-tools.ts`

```typescript
export const getToolsForContext = (
  projectPath: string,
  settings: Settings
): { declarations: ToolDeclaration[]; handlers: Record<string, ToolHandler> } => {
  const declarations: ToolDeclaration[] = [];
  const handlers: Record<string, ToolHandler> = {};
  
  // File tools (always available)
  declarations.push(readFileTool, writeFileTool, searchFileTool);
  handlers['read_file'] = createReadFileHandler(projectPath);
  handlers['write_file'] = createWriteFileHandler(projectPath);
  
  // Planning tools
  declarations.push(planningUpdateTool, planningReadTool);
  handlers['planning_update'] = createPlanningHandler(projectPath);
  
  // Search tools (conditional on API keys)
  if (settings.serpApiKey && settings.enableSerpSearch) {
    declarations.push(serpSearchTool);
    handlers['serp_search'] = createSerpHandler(settings.serpApiKey);
  }
  
  // ... more tools
  
  return { declarations, handlers };
};
```

## Tool Execution Flow

```
LLM Response with tool_calls
    ↓
Parse tool_calls array
    ↓
For each tool_call:
    ├── Extract name and arguments
    ├── Find handler in registry
    ├── Validate arguments
    ├── Execute handler
    └── Collect result
    ↓
Format results as tool messages
    ↓
Send back to LLM
```

## Adding New Tools

### 1. Create Declaration
```typescript
// deep-agents-tools/my-tools/my-tool.ts
export const myToolDeclaration: ToolDeclaration = {
  type: 'function',
  function: {
    name: 'my_tool',
    description: 'What this tool does',
    parameters: {
      type: 'object',
      properties: {
        param1: { type: 'string', description: 'First parameter' }
      },
      required: ['param1']
    }
  }
};
```

### 2. Create Handler
```typescript
export const createMyToolHandler = (context: ToolContext) => {
  return async ({ param1 }: { param1: string }): Promise<string> => {
    // Implementation
    return JSON.stringify({ success: true, result: '...' });
  };
};
```

### 3. Register in structured-tools.ts
```typescript
// Add to getToolsForContext
declarations.push(myToolDeclaration);
handlers['my_tool'] = createMyToolHandler({ projectPath });
```

## Key Files Reference

| File | Purpose |
|------|---------|
| `deep-agents-tools/structured-tools.ts` | Main registry |
| `deep-agents-tools/file-tools/*.ts` | File operations |
| `deep-agents-tools/planning-tool/*.ts` | Planning |
| `deep-agents-tools/scratchpad/*.ts` | Scratchpad |
| `deep-agents-tools/internet-search-tools/*.ts` | Search |
| `deep-agents-tools/data-tools/*.ts` | Data analysis |
| `deep-agents-tools/ml-tools/*.ts` | Machine learning |
| `deep-agents-tools/studio/*.ts` | Studio features |
| `deep-agents-tools/document-tools/*.ts` | Documents |
