# Orion O5 Documentation Index
**Version:** O5-Model Version 0.x.y  
**Documentation Date:** January 14, 2026  
**Status:** Current State Documentation

## Overview

This documentation captures the current state of Orion O5 as of January 14, 2026. It reflects all developments since the January 4, 2026 baseline documented in `0.START-4.1.26`.

## Key Entry Points

| Purpose | File | Description |
|---------|------|-------------|
| Main Application | `App.tsx` | Root React component with routing and state |
| System Prompt | `deep-agents-tools/orion-system-prompt.ts` | LLM instructions and agent behavior |
| Rust Backend | `src-tauri/src/lib.rs` | Tauri command registration |
| Type Definitions | `types.ts` | Core TypeScript types |
| Editor Store | `stores/useEditorStore.ts` | Editor/tab state management |
| UI Store | `stores/useUIStore.ts` | Global UI state |

## Critical Directories

| Directory | Purpose |
|-----------|---------|
| `components/` | React UI components |
| `services/` | Business logic and external integrations |
| `deep-agents-tools/` | LLM tools, agents, and capabilities |
| `src-tauri/` | Rust backend and native capabilities |
| `stores/` | Zustand state stores |
| `hooks/` | Custom React hooks |
| `utils/` | Utility functions |

## Documentation Structure

### Core Architecture
- [01-PRODUCT-OVERVIEW.md](./01-PRODUCT-OVERVIEW.md) - What Orion is and who it's for
- [02-ARCHITECTURE-OVERVIEW.md](./02-ARCHITECTURE-OVERVIEW.md) - System architecture and data flow
- [03-TECH-STACK.md](./03-TECH-STACK.md) - Technologies, frameworks, and dependencies

### Security & Configuration
- [04-SECURITY-FRAMEWORK.md](./04-SECURITY-FRAMEWORK.md) - Security architecture and implementation
- [05-API-KEY-MANAGEMENT.md](./05-API-KEY-MANAGEMENT.md) - Secure API key handling

### Agent System
- [06-AGENT-ARCHITECTURE.md](./06-AGENT-ARCHITECTURE.md) - Hierarchical agent system
- [07-SUBAGENT-DELEGATION.md](./07-SUBAGENT-DELEGATION.md) - Task delegation patterns
- [08-CONTEXT-MANAGEMENT.md](./08-CONTEXT-MANAGEMENT.md) - Scratchpad and memory systems

### Tools & Capabilities
- [09-TOOL-SYSTEM.md](./09-TOOL-SYSTEM.md) - Tool architecture and registration
- [10-DATA-ANALYST-SYSTEM.md](./10-DATA-ANALYST-SYSTEM.md) - **NEW** Statistical engine and ML
- [11-SPECIALIST-SYSTEM.md](./11-SPECIALIST-SYSTEM.md) - **NEW** Specialist tab architecture
- [12-STUDIO-SYSTEM.md](./12-STUDIO-SYSTEM.md) - Studio features and exports

### Development
- [13-DEVELOPMENT-GUIDELINES.md](./13-DEVELOPMENT-GUIDELINES.md) - Coding standards and practices
- [14-DEPLOYMENT-ARCHITECTURE.md](./14-DEPLOYMENT-ARCHITECTURE.md) - Build and deployment
- [15-EXTENSIBILITY-GUIDE.md](./15-EXTENSIBILITY-GUIDE.md) - Adding new features

## Major Changes Since Baseline (4.1.26)

### New Systems
1. **Data Analyst System** - Complete statistical analysis platform
   - Rust-powered statistical engine (15 analysis types)
   - Data import/export (SPSS, SAS, Stata, R, Excel, CSV)
   - 25+ visualization types with Canvas rendering
   - Machine Learning (supervised/unsupervised)
   - AI-powered per-analysis insights (Stage 5)

2. **Specialist Tab System** - Integrated analysis panels
   - Project Analyst with structure scanning
   - Data Analyst integration
   - Archive system for saving/loading outputs
   - Editor integration for specialist outputs

3. **Document Structure Tool** - Large document handling
   - `map_document_structure` tool
   - Pattern-based structure detection
   - Segment-based analysis for unstructured documents

### Enhanced Features
- **PDF Export** - Semantic pagination with 3-line threshold
- **Studio** - `document-structure` type added
- **Subagent UI** - Reviewer role colors, progress indicators

### Bug Fixes
- SpecialistStorageService Tauri commands
- Studio service API key synchronization
- TypeScript type alignment fixes
- OpenRouter duplicate tool declarations

## Quick Reference: File Locations

### Statistical Engine
```
deep-agents-tools/data-tools/
├── statistical-engine.ts      # Core statistics wrapper
├── hypothesis-testing.ts      # T-tests, ANOVA, Chi-square
├── regression-analysis.ts     # Linear/multiple regression
├── correlation-analysis.ts    # Pearson/Spearman correlation
└── format-handlers/           # Data import parsers
    ├── spss-reader.ts
    ├── sas-reader.ts
    ├── stata-reader.ts
    └── rdata-reader.ts
```

### ML Tools
```
deep-agents-tools/ml-tools/
├── supervised-learning.ts     # Logistic regression, Random Forest, KNN
├── unsupervised-learning.ts   # K-means, DBSCAN, hierarchical
└── feature-selection.ts       # RFE, variance threshold, correlation
```

### Rust Math Backend
```
src-tauri/src/math/
├── mod.rs                     # Module exports and Tauri commands
├── statistics.rs              # Core statistical algorithms
└── matrix.rs                  # Linear algebra operations
```

### AI Analysis Service
```
services/aiAnalysisService.ts  # AI insight generation (1300+ lines)
```

### Specialist Components
```
components/specialist/
├── SpecialistTab.tsx          # Main specialist tab
├── DataAnalysisRenderer.tsx   # Data analysis display
├── ProjectStructureRenderer.tsx
└── SpecialistArchive.tsx      # Saved outputs browser
```

## Related Documentation

- Development notes: `../3.DEVELOPMENT/`
- Planning documents: `../2.PLAN/`
- Guidelines: `../5.GUIDELINES/`
- Issue tracking: `../4.ISSUES/`
