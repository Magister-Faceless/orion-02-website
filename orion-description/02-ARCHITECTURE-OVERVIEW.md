# Architecture Overview
**Version:** O5-Model Version 0.x.y  
**Date:** January 14, 2026

## System Architecture

Orion uses a **dual-process architecture** built on Tauri 2.x:

```
┌─────────────────────────────────────────────────────────────────┐
│                      ORION APPLICATION                          │
├─────────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              UI PROCESS (Webview)                        │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │   │
│  │  │   React  │ │  Zustand │ │ Services │ │Deep Agent│   │   │
│  │  │Components│ │  Stores  │ │  Layer   │ │  Tools   │   │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │   │
│  └─────────────────────────────────────────────────────────┘   │
│                              │                                   │
│                    Tauri IPC Bridge                              │
│                              │                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │             BACKEND PROCESS (Rust/Tauri)                 │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │   │
│  │  │Filesystem│ │  Search  │ │   Math   │ │ Document │   │   │
│  │  │ Gateway  │ │  Engine  │ │  Engine  │ │Processing│   │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## Process Responsibilities

### UI Process (TypeScript/React)

| Component | Location | Purpose |
|-----------|----------|---------|
| **React Components** | `components/` | User interface rendering |
| **Zustand Stores** | `stores/` | Global state management |
| **Services** | `services/` | Business logic, API calls |
| **Deep Agent Tools** | `deep-agents-tools/` | LLM tool definitions and handlers |

### Backend Process (Rust/Tauri)

| Module | Location | Purpose |
|--------|----------|---------|
| **Filesystem Gateway** | `src-tauri/src/fs_gateway.rs` | Sandboxed file operations |
| **Search Engine** | `src-tauri/src/commands/search.rs` | Fast text search |
| **Math Engine** | `src-tauri/src/math/` | Statistical computations |
| **Document Processing** | `src-tauri/src/commands/document.rs` | PDF, Office file handling |

## Data Flow

### 1. User Interaction → LLM Response
```
User Input
    ↓
Chat Component (components/Chat.tsx)
    ↓
OpenRouter Service (services/openRouterService.ts)
    ↓
OpenRouter API
    ↓
LLM Response (may include tool_calls)
    ↓
Tool Execution (deep-agents-tools/structured-tools.ts)
    ↓
Tool Handlers (domain-specific)
    ↓
Response to User
```

### 2. File Operations
```
Tool Request (e.g., read_file)
    ↓
Tauri invoke() call
    ↓
Rust Command Handler (src-tauri/src/commands/)
    ↓
Filesystem Gateway (validation, sandboxing)
    ↓
Native Filesystem
    ↓
Response to Tool Handler
```

### 3. Statistical Analysis (NEW)
```
User loads data in Data Analyst
    ↓
Data Import Wizard (components/data/DataImportWizard.tsx)
    ↓
Format Handlers (deep-agents-tools/data-tools/format-handlers/)
    ↓
Run Analysis Button
    ↓
Rust Math Engine (invoke 'run_statistical_analysis')
    ↓
src-tauri/src/math/statistics.rs
    ↓
Results to AdvancedDataAnalyst Component
    ↓
AI Insight Generation (services/aiAnalysisService.ts)
    ↓
Display with Visualizations
```

## Key Architectural Patterns

### 1. Disk-First Storage
All persistent data lives in the project's `.orion/` directory:
```
.orion/
├── chat.json           # Conversation history
├── settings.json       # API keys, preferences
├── instructions.md     # Project-specific rules
├── scratchpad/         # Agent working memory
├── studio/            # Studio outputs
├── specialist/        # Specialist analysis outputs
└── skills/            # Custom skill definitions
```

### 2. Tool-Based Agent Architecture
LLM communicates through structured tool calls:
```typescript
// Tool Declaration
{
  type: 'function',
  function: {
    name: 'read_file',
    description: 'Read contents of a file',
    parameters: {
      type: 'object',
      properties: {
        path: { type: 'string', description: 'File path' }
      },
      required: ['path']
    }
  }
}

// Tool Handler
handlers['read_file'] = async ({ path }) => {
  return await invoke('read_project_file', { relativePath: path });
};
```

### 3. Hierarchical Agent Delegation
```
Supervisor Agent
    │
    ├── Receives user request
    ├── Creates plan (planning_update tool)
    ├── Delegates to subagent (subagent_delegate tool)
    │       │
    │       └── Subagent executes with limited tool set
    │           └── Returns result to supervisor
    │
    └── Synthesizes final response
```

### 4. Service Layer Pattern
Services encapsulate business logic:
```typescript
// services/openRouterService.ts
export const chatCompletion = async (
  messages: ChatMessage[],
  settings: Settings,
  tools?: ToolDeclaration[]
) => {
  // API call logic, error handling, retries
};
```

## Component Architecture

### Editor Tabs
Multiple tab types supported via `EditorTabType`:
```typescript
type EditorTabType = 
  | 'file'              // Code/text files
  | 'scratchpad'        // Agent scratchpad
  | 'plan'              // Planning view
  | 'subagents'         // Subagent runner
  | 'skills'            // Skills panel
  | 'tools'             // Tools browser
  | 'studio'            // Studio outputs
  | 'data-analyst'      // Data analysis
  | 'project-analyst'   // Project structure
  | 'specialist-output' // Saved specialist outputs
```

### State Management
Two main Zustand stores:

**useEditorStore** (`stores/useEditorStore.ts`):
- Open tabs and active tab
- File content cache
- Editor preferences

**useUIStore** (`stores/useUIStore.ts`):
- Panel visibility
- Mobile tab state
- Modal states

## Key Files Reference

| File | Purpose |
|------|---------|
| `App.tsx` | Root component, routing |
| `types.ts` | Core type definitions |
| `deep-agents-tools/orion-system-prompt.ts` | LLM instructions |
| `deep-agents-tools/structured-tools.ts` | Tool registry |
| `services/openRouterService.ts` | LLM API client |
| `stores/useEditorStore.ts` | Editor state |
| `src-tauri/src/lib.rs` | Tauri command registration |
| `src-tauri/src/fs_gateway.rs` | File system operations |

## Security Boundaries

1. **Tauri Sandboxing**: File operations restricted to project directory
2. **API Key Isolation**: Keys encrypted with AES-256-GCM
3. **IPC Validation**: All Tauri commands validate inputs
4. **Content Security Policy**: Webview restricted from arbitrary network access
