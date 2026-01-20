# Studio System
**Version:** O5-Model Version 0.x.y  
**Date:** January 14, 2026

## Overview

The Studio System provides visual content generation capabilities through both AI-generated and manually created outputs.

## Studio Types (18 Total)

| Type | Description | Export Formats |
|------|-------------|----------------|
| `slides` | Presentation slides | JSON, PNG, HTML, PPTX |
| `mindmap` | Mind maps | JSON, PNG |
| `chart` | Data charts | JSON, PNG |
| `infographic` | Visual infographics | JSON, PNG, HTML |
| `zettelkasten` | Zettelkasten notes | JSON, HTML |
| `cornell` | Cornell notes | JSON, PNG, HTML, PDF |
| `quiz` | Interactive quizzes | JSON, HTML |
| `flashcard` | Study flashcards | JSON, PNG, HTML |
| `timeline` | Chronological timelines | JSON, PNG, HTML |
| `summary` | Document summaries | JSON, HTML |
| `decision-matrix` | Decision matrices | JSON, HTML |
| `argument-map` | Argument maps | JSON, PNG, HTML |
| `literature-review` | Literature reviews | JSON, HTML |
| `knowledge-graph` | Knowledge graphs | JSON, PNG, HTML |
| `concept-map` | Concept maps | JSON, PNG, HTML |
| `3d-model` | 3D model scripts | JSON, PNG |
| `mermaid` | Mermaid diagrams | JSON, PNG, HTML |
| `document-structure` | **NEW** Document outlines | JSON, HTML |

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      STUDIO SYSTEM                               │
├─────────────────────────────────────────────────────────────────┤
│  Components (components/studio/)                                 │
│  ├── StudioViewer.tsx           # Main renderer                 │
│  ├── ExportMenu.tsx             # Export functionality          │
│  ├── SlideRenderer.tsx          # Slides rendering              │
│  ├── MindmapRenderer.tsx        # Mindmap rendering             │
│  ├── CornellRenderer.tsx        # Cornell notes                 │
│  └── ... (type-specific renderers)                              │
├─────────────────────────────────────────────────────────────────┤
│  Services (services/studio/)                                     │
│  ├── studio-service.ts          # Generation logic              │
│  ├── export-service.ts          # Export handling               │
│  ├── types.ts                   # Type definitions              │
│  └── utils.ts                   # Shared utilities              │
├─────────────────────────────────────────────────────────────────┤
│  Tools (deep-agents-tools/studio/)                              │
│  ├── create-studio-output.ts    # Generic creation tool         │
│  └── studio-tools.ts            # Type-specific tools           │
└─────────────────────────────────────────────────────────────────┘
```

## Generation Methods

### 1. AI-Generated (via Chat)
User asks the assistant to create visual content:
```
User: "Create a mind map about machine learning concepts"
    ↓
Assistant uses create_studio_output tool
    ↓
Studio service generates structure
    ↓
Opens in Studio tab
```

### 2. Tool-Based (Agent)
Agent decides to create studio content:
```typescript
// Tool call from agent
{
  name: 'create_studio_output',
  arguments: {
    type: 'mindmap',
    title: 'Machine Learning Concepts',
    data: {
      central: 'Machine Learning',
      branches: [
        { name: 'Supervised', children: [...] },
        { name: 'Unsupervised', children: [...] }
      ]
    }
  }
}
```

## Export System

### Export Service
**File:** `services/studio/export-service.ts` (74.5KB)

```typescript
export type ExportFormat = 'json' | 'png' | 'html' | 'pdf' | 'pptx';

export const exportStudioOutput = async (
  type: StudioType,
  data: any,
  element: HTMLElement | null,
  options: ExportOptions
): Promise<ExportResult> => {
  switch (options.format) {
    case 'json':
      return exportAsJson(data, options.filename);
    case 'png':
      return exportAsPng(element, options.filename);
    case 'html':
      return exportAsHtml(type, data, options.filename);
    case 'pdf':
      return exportAsPdf(element, type, data, options.filename);
    case 'pptx':
      return exportAsPptx(data, options.filename);
  }
};
```

### Format Availability
**File:** `components/studio/ExportMenu.tsx`

```typescript
const AVAILABLE_FORMATS: Record<StudioType, ExportFormat[]> = {
  slides: ['json', 'png', 'html', 'pptx'],
  mindmap: ['json', 'png'],
  chart: ['json', 'png'],
  cornell: ['json', 'png', 'html', 'pdf'],
  'document-structure': ['json', 'html'],  // NEW
  // ... other types
};
```

### PDF Export (Enhanced)
**File:** `services/pdfExport.ts`

Semantic pagination with 3-line threshold:
```typescript
// Keeps related content together
const shouldBreakPage = (element: HTMLElement, remainingSpace: number): boolean => {
  // Don't break if less than 3 lines would be orphaned
  const lineHeight = parseInt(getComputedStyle(element).lineHeight);
  const minOrphanHeight = lineHeight * 3;
  
  if (remainingSpace < minOrphanHeight) {
    return true; // Break to avoid orphans
  }
  return false;
};
```

## Storage

### Studio Outputs Location
```
.orion/studio/
├── slides/
│   └── presentation-2026-01-14.json
├── mindmaps/
│   └── concepts-2026-01-14.json
├── cornell/
│   └── lecture-notes-2026-01-14.json
└── exports/
    └── presentation-2026-01-14.pptx
```

### Output Structure
```typescript
interface StudioOutput {
  id: string;
  type: StudioType;
  title: string;
  createdAt: string;
  updatedAt: string;
  data: StudioTypeData; // Type-specific data
}
```

## Type-Specific Data Structures

### Slides
```typescript
interface SlideData {
  title: string;
  slides: Array<{
    title: string;
    content: string;
    notes?: string;
    layout: 'title' | 'content' | 'two-column';
  }>;
}
```

### Cornell Notes
```typescript
interface CornellData {
  title: string;
  date: string;
  cues: string[];    // Left column
  notes: string[];   // Right column
  summary: string;   // Bottom section
}
```

### Document Structure (NEW)
```typescript
interface DocumentStructureData {
  title: string;
  sections: Array<{
    id: string;
    title: string;
    location: string;
    type: 'detected' | 'inferred';
    description?: string;
  }>;
  method: 'pattern_search' | 'sample_analysis';
  total_lines?: number;
}
```

## Studio Tools

### Generic Creation Tool
**File:** `deep-agents-tools/studio/create-studio-output.ts`

```typescript
export const createStudioOutputTool: ToolDeclaration = {
  type: 'function',
  function: {
    name: 'create_studio_output',
    description: 'Create visual content (slides, mindmaps, charts, etc.)',
    parameters: {
      type: 'object',
      properties: {
        type: {
          type: 'string',
          enum: ['slides', 'mindmap', 'chart', ...],
          description: 'Type of studio output'
        },
        title: {
          type: 'string',
          description: 'Title of the output'
        },
        data: {
          type: 'object',
          description: 'Type-specific data structure'
        }
      },
      required: ['type', 'title', 'data']
    }
  }
};
```

## PowerPoint Export

### Conversion Service
**File:** `services/studio/slide-to-pptx.ts`

```typescript
export const convertSlideDataToPptxInput = (slideData: SlideData): PptxInput => {
  return {
    title: slideData.title,
    slides: slideData.slides.map(slide => ({
      title: slide.title,
      content: slide.content,
      notes: slide.notes,
      layout: mapLayoutType(slide.layout)
    }))
  };
};
```

### Rust Command
```rust
#[tauri::command]
pub async fn write_pptx_file(
    project_root: String,
    input: PptxInput
) -> Result<(), String> {
    let pptx = create_pptx(&input)?;
    let path = PathBuf::from(&project_root).join(&input.path);
    pptx.write_to_file(&path)?;
    Ok(())
}
```

## Key Files Reference

| File | Size | Purpose |
|------|------|---------|
| `services/studio/export-service.ts` | 74.5KB | Export logic |
| `services/studio/studio-service.ts` | 30.7KB | Generation |
| `services/studio/types.ts` | 23.6KB | Type definitions |
| `components/studio/ExportMenu.tsx` | 6.3KB | Export UI |
| `components/studio/StudioViewer.tsx` | - | Main renderer |
| `deep-agents-tools/studio/*.ts` | - | Studio tools |
