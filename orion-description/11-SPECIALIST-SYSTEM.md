# Specialist System
**Version:** O5-Model Version 0.x.y  
**Date:** January 14, 2026  
**Status:** NEW - Implemented January 2026

## Overview

The Specialist System provides dedicated analysis panels integrated into Orion's editor, allowing users to perform specialized analyses with persistent outputs.

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    SPECIALIST SYSTEM                             │
├─────────────────────────────────────────────────────────────────┤
│  UI Components (components/specialist/)                          │
│  ├── SpecialistTab.tsx          # Main specialist panel         │
│  ├── SpecialistsPanel.tsx       # Specialist selector           │
│  ├── ProjectAnalyst.tsx         # Project structure analyzer    │
│  ├── DataAnalysisRenderer.tsx   # Data analysis display         │
│  ├── ProjectStructureRenderer.tsx# Structure visualization      │
│  └── SpecialistArchive.tsx      # Saved outputs browser         │
├─────────────────────────────────────────────────────────────────┤
│  Services (services/specialist/)                                 │
│  ├── specialistStorageService.ts # Save/load operations         │
│  ├── projectStructureScanner.ts  # Directory scanning           │
│  └── types.ts                    # Type definitions             │
└─────────────────────────────────────────────────────────────────┘
```

## Specialist Types

### Project Analyst
Analyzes project structure and provides insights:
- Directory tree visualization
- File type statistics
- Dependency analysis
- Architecture overview

### Data Analyst
Full statistical analysis platform:
- See [10-DATA-ANALYST-SYSTEM.md](./10-DATA-ANALYST-SYSTEM.md)

## Storage System

### SpecialistStorageService
**File:** `services/specialist/specialistStorageService.ts`

```typescript
export class SpecialistStorageService {
  private projectPath: string;
  private readonly SPECIALIST_DIR = '.orion/specialist';

  // Save project structure output
  async saveProjectStructure(output: ProjectStructureOutput): Promise<string> {
    await this.ensureDirectories();
    const filename = `structure-${this.generateTimestamp()}.json`;
    await invoke('write_project_file', {
      projectRoot: this.projectPath,
      relativePath: `${this.SPECIALIST_DIR}/project/${filename}`,
      content: JSON.stringify(output, null, 2)
    });
    return fullPath;
  }

  // Save data analysis output
  async saveDataAnalysis(output: DataAnalysisOutput): Promise<string> {
    await this.ensureDirectories();
    const filename = `analysis-${safeName}-${timestamp}.json`;
    await invoke('write_project_file', { ... });
    return fullPath;
  }

  // List all outputs
  async listAllOutputs(): Promise<SpecialistOutputInfo[]> {
    const projectOutputs = await this.listOutputs('project');
    const dataOutputs = await this.listOutputs('data');
    return [...projectOutputs, ...dataOutputs].sort(byDate);
  }

  // Load specific output
  async loadOutput<T>(path: string): Promise<T | null> { ... }

  // Delete output
  async deleteOutput(path: string): Promise<boolean> { ... }
}
```

### Storage Structure
```
.orion/specialist/
├── project/
│   ├── structure-2026-01-14T10-30-00.json
│   └── structure-2026-01-12T15-45-00.json
└── data/
    ├── analysis-sales-data-2026-01-14T11-00-00.json
    └── analysis-survey-results-2026-01-13T09-15-00.json
```

## Type Definitions

**File:** `services/specialist/types.ts`

```typescript
// Base output type
export interface SpecialistOutput {
  id: string;
  type: 'project-structure' | 'data-analysis';
  name: string;
  createdAt: string;
  version: string;
}

// Project structure output
export interface ProjectStructureOutput extends SpecialistOutput {
  type: 'project-structure';
  structure: DirectoryNode;
  statistics: FileStatistics;
  insights?: string[];
}

// Data analysis output
export interface DataAnalysisOutput extends SpecialistOutput {
  type: 'data-analysis';
  datasetInfo: DatasetInfo;
  analyses: AnalysisResult[];
  aiInsights?: PerAnalysisAIResult[];
  synthesis?: ComprehensiveSynthesis;
}

// Output info for listing
export interface SpecialistOutputInfo {
  path: string;
  id: string;
  name: string;
  type: 'project-structure' | 'data-analysis';
  createdAt: string;
}
```

## Editor Integration

### Tab Types
**File:** `types.ts`

```typescript
export type EditorTabType = 
  | 'file' 
  | 'scratchpad' 
  | 'plan' 
  | 'subagents' 
  | 'skills' 
  | 'tools' 
  | 'studio' 
  | 'data-analyst'        // Live data analyst
  | 'project-analyst'     // Live project analyst
  | 'specialist-output';  // Saved specialist output

export interface EditorTab {
  id: string;
  name: string;
  type: EditorTabType;
  // Specialist-specific fields
  specialistType?: string;
  specialistOutputPath?: string;
  specialistData?: any;
}
```

### Opening Specialist Outputs
**File:** `stores/useEditorStore.ts`

```typescript
const openSpecialistOutput = async (outputInfo: SpecialistOutputInfo) => {
  const storage = createSpecialistStorage(projectPath);
  const data = await storage.loadOutput(outputInfo.path);
  
  openTab({
    id: `specialist-${outputInfo.id}`,
    name: outputInfo.name,
    type: 'specialist-output',
    specialistType: outputInfo.type,
    specialistOutputPath: outputInfo.path,
    specialistData: data
  });
};
```

## UI Components

### SpecialistTab
**File:** `components/specialist/SpecialistTab.tsx`

Main container that routes to appropriate renderer:
```typescript
const SpecialistTab: React.FC<Props> = ({ tab }) => {
  if (tab.type === 'data-analyst') {
    return <AdvancedDataAnalyst projectPath={projectPath} />;
  }
  
  if (tab.type === 'project-analyst') {
    return <ProjectAnalyst projectPath={projectPath} />;
  }
  
  if (tab.type === 'specialist-output') {
    return <SpecialistOutputRenderer data={tab.specialistData} />;
  }
};
```

### SpecialistArchive
**File:** `components/specialist/SpecialistArchive.tsx`

Browse saved outputs:
```typescript
const SpecialistArchive: React.FC = () => {
  const [outputs, setOutputs] = useState<SpecialistOutputInfo[]>([]);
  
  useEffect(() => {
    const storage = createSpecialistStorage(projectPath);
    storage.listAllOutputs().then(setOutputs);
  }, [projectPath]);
  
  return (
    <div>
      {outputs.map(output => (
        <OutputCard 
          key={output.id}
          output={output}
          onOpen={() => openSpecialistOutput(output)}
          onDelete={() => deleteOutput(output)}
        />
      ))}
    </div>
  );
};
```

### DataAnalysisRenderer
**File:** `components/specialist/DataAnalysisRenderer.tsx`

Renders saved data analysis:
- Dataset summary
- Analysis results
- AI insights (if present)
- Visualizations

### ProjectStructureRenderer
**File:** `components/specialist/ProjectStructureRenderer.tsx`

Renders project structure:
- Directory tree
- File statistics
- Type breakdown
- Insights

## Tauri Commands Used

The specialist system uses these Tauri commands:

| Command | Purpose |
|---------|---------|
| `create_project_item` | Create directories |
| `write_project_file` | Save output JSON |
| `list_project_dir` | List saved outputs |
| `read_project_file` | Load output JSON |
| `delete_project_item` | Delete outputs |

## Key Files Reference

| File | Purpose |
|------|---------|
| `services/specialist/specialistStorageService.ts` | Storage operations |
| `services/specialist/types.ts` | Type definitions |
| `services/specialist/projectStructureScanner.ts` | Directory scanning |
| `components/specialist/SpecialistTab.tsx` | Main panel |
| `components/specialist/SpecialistsPanel.tsx` | Selector UI |
| `components/specialist/ProjectAnalyst.tsx` | Project analyzer |
| `components/specialist/DataAnalysisRenderer.tsx` | Data display |
| `components/specialist/SpecialistArchive.tsx` | Archive browser |
