# Extensibility Guide
**Version:** O5-Model Version 0.x.y  
**Date:** January 14, 2026

## Overview

Orion is designed for extensibility through multiple mechanisms: skills, tools, studio types, and specialist panels.

## Extension Points

```
┌─────────────────────────────────────────────────────────────────┐
│                   EXTENSIBILITY LAYERS                           │
├─────────────────────────────────────────────────────────────────┤
│  User Level                                                      │
│  ├── Custom Skills (project-specific)                           │
│  └── Project Instructions (behavior rules)                      │
├─────────────────────────────────────────────────────────────────┤
│  Developer Level                                                 │
│  ├── New Tools (LLM capabilities)                               │
│  ├── Studio Types (visual outputs)                              │
│  ├── Specialist Panels (analysis types)                         │
│  └── Search Integrations (API connectors)                       │
├─────────────────────────────────────────────────────────────────┤
│  System Level                                                    │
│  └── Rust Commands (performance-critical)                       │
└─────────────────────────────────────────────────────────────────┘
```

## Adding Custom Skills

### 1. Built-in Skills
**Location:** `src-tauri/builtin-skills/`

Create a JSON file:
```json
{
  "name": "my-custom-skill",
  "displayName": "My Custom Skill",
  "description": "What this skill does",
  "category": "research",
  "content": "When performing research tasks:\n1. Always check primary sources\n2. Verify with multiple sources\n3. Document all citations",
  "enabled": true
}
```

### 2. Project Skills
Users can create skills in `.orion/skills/`:
```json
{
  "name": "project-specific",
  "displayName": "Project Guidelines",
  "content": "For this project:\n- Use TypeScript strict mode\n- Follow existing patterns\n- Add tests for new features",
  "enabled": true
}
```

See: `ORION-O5-VERSION-0/5.GUIDELINES/01-creating-builtin-skills.md`

## Adding New Tools

### Step 1: Create Tool Declaration
```typescript
// deep-agents-tools/my-tools/my-tool.ts
import { ToolDeclaration } from '../../types';

export const myToolDeclaration: ToolDeclaration = {
  type: 'function',
  function: {
    name: 'my_tool',
    description: 'Describe what the tool does clearly for the LLM',
    parameters: {
      type: 'object',
      properties: {
        param1: {
          type: 'string',
          description: 'Description of parameter'
        },
        param2: {
          type: 'number',
          description: 'Optional numeric parameter',
          default: 10
        }
      },
      required: ['param1']
    }
  }
};
```

### Step 2: Create Tool Handler
```typescript
// deep-agents-tools/my-tools/my-tool.ts (continued)
export const createMyToolHandler = (projectPath: string) => {
  return async ({ param1, param2 = 10 }: { param1: string; param2?: number }) => {
    try {
      // Tool implementation
      const result = await doSomething(param1, param2);
      
      return JSON.stringify({
        success: true,
        result
      });
    } catch (error) {
      return JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  };
};
```

### Step 3: Register in structured-tools.ts
```typescript
// deep-agents-tools/structured-tools.ts
import { myToolDeclaration, createMyToolHandler } from './my-tools/my-tool';

export const getToolsForContext = (projectPath: string, settings: Settings) => {
  const declarations: ToolDeclaration[] = [];
  const handlers: Record<string, ToolHandler> = {};
  
  // Add your tool
  declarations.push(myToolDeclaration);
  handlers['my_tool'] = createMyToolHandler(projectPath);
  
  // ... existing tools
  
  return { declarations, handlers };
};
```

## Adding Studio Types

### Step 1: Add Type Definition
```typescript
// services/studio/types.ts
export type StudioType = 
  | 'slides' | 'mindmap' | /* existing types */ 
  | 'my-new-type';  // Add here

export interface MyNewTypeData {
  title: string;
  items: Array<{
    id: string;
    content: string;
  }>;
}
```

### Step 2: Create Renderer Component
```typescript
// components/studio/MyNewTypeRenderer.tsx
interface Props {
  data: MyNewTypeData;
  editable?: boolean;
}

export const MyNewTypeRenderer: React.FC<Props> = ({ data, editable }) => {
  return (
    <div className="my-new-type">
      <h1>{data.title}</h1>
      {data.items.map(item => (
        <div key={item.id}>{item.content}</div>
      ))}
    </div>
  );
};
```

### Step 3: Add to StudioViewer
```typescript
// components/studio/StudioViewer.tsx
const StudioViewer: React.FC<Props> = ({ type, data }) => {
  switch (type) {
    case 'my-new-type':
      return <MyNewTypeRenderer data={data} />;
    // ... other cases
  }
};
```

### Step 4: Add Export Formats
```typescript
// components/studio/ExportMenu.tsx
const AVAILABLE_FORMATS: Record<StudioType, ExportFormat[]> = {
  // ... existing
  'my-new-type': ['json', 'png', 'html'],
};
```

See: `ORION-O5-VERSION-0/5.GUIDELINES/02-creating-studio-features.md`

## Adding Specialist Panels

### Step 1: Define Output Type
```typescript
// services/specialist/types.ts
export interface MySpecialistOutput extends SpecialistOutput {
  type: 'my-specialist';
  analysisData: MyAnalysisData;
  insights: string[];
}
```

### Step 2: Create Component
```typescript
// components/specialist/MySpecialist.tsx
export const MySpecialist: React.FC<Props> = ({ projectPath }) => {
  const [data, setData] = useState<MyAnalysisData | null>(null);
  
  const runAnalysis = async () => {
    const results = await performAnalysis(projectPath);
    setData(results);
  };
  
  return (
    <div>
      <button onClick={runAnalysis}>Run Analysis</button>
      {data && <MyAnalysisRenderer data={data} />}
    </div>
  );
};
```

### Step 3: Add to SpecialistTab
```typescript
// components/specialist/SpecialistTab.tsx
const SpecialistTab: React.FC<Props> = ({ tab }) => {
  if (tab.type === 'my-specialist') {
    return <MySpecialist projectPath={projectPath} />;
  }
  // ... other types
};
```

### Step 4: Update EditorTabType
```typescript
// types.ts
export type EditorTabType = 
  | 'file' | 'scratchpad' | /* existing */ 
  | 'my-specialist';
```

## Adding Search Integrations

### Step 1: Create Search Tool
```typescript
// deep-agents-tools/internet-search-tools/my-search.ts
export const mySearchTool: ToolDeclaration = {
  type: 'function',
  function: {
    name: 'my_search',
    description: 'Search [provider name] for [what]',
    parameters: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search query' },
        limit: { type: 'number', description: 'Max results' }
      },
      required: ['query']
    }
  }
};

export const createMySearchHandler = (apiKey: string) => {
  return async ({ query, limit = 10 }: { query: string; limit?: number }) => {
    const response = await fetch(`https://api.provider.com/search?q=${query}&limit=${limit}`, {
      headers: { 'Authorization': `Bearer ${apiKey}` }
    });
    return JSON.stringify(await response.json());
  };
};
```

### Step 2: Add Settings Fields
```typescript
// types.ts
export interface Settings {
  // ... existing
  mySearchApiKey?: string;
  enableMySearch?: boolean;
}
```

### Step 3: Conditionally Register
```typescript
// deep-agents-tools/structured-tools.ts
if (settings.mySearchApiKey && settings.enableMySearch) {
  declarations.push(mySearchTool);
  handlers['my_search'] = createMySearchHandler(settings.mySearchApiKey);
}
```

## Adding Rust Commands

### Step 1: Define Command
```rust
// src-tauri/src/commands/my_command.rs
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize)]
pub struct MyInput {
    pub data: Vec<f64>,
}

#[derive(Serialize, Deserialize)]
pub struct MyOutput {
    pub result: f64,
}

#[tauri::command]
pub async fn my_computation(input: MyInput) -> Result<MyOutput, String> {
    let result = process_data(&input.data)?;
    Ok(MyOutput { result })
}
```

### Step 2: Register in lib.rs
```rust
// src-tauri/src/lib.rs
mod commands;
use commands::my_command::my_computation;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            // ... existing commands
            my_computation,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
```

### Step 3: Call from TypeScript
```typescript
import { invoke } from '@tauri-apps/api/core';

const result = await invoke<{ result: number }>('my_computation', {
  input: { data: [1, 2, 3, 4, 5] }
});
```

## Best Practices

### Tool Design
1. **Clear descriptions** - LLM relies on description to know when to use
2. **Validate inputs** - Check required fields, types, ranges
3. **Return structured JSON** - Easy for LLM to parse
4. **Handle errors gracefully** - Return error objects, not throw

### Component Design
1. **Keep focused** - One responsibility per component
2. **Accept props for data** - Don't fetch inside renderer
3. **Provide loading states** - Show progress during async ops
4. **Support export** - Add to export menu if applicable

### Performance
1. **Use Rust for computation** - Heavy math, file parsing
2. **Memoize expensive renders** - React.memo, useMemo
3. **Lazy load large components** - React.lazy
4. **Batch state updates** - Reduce re-renders
