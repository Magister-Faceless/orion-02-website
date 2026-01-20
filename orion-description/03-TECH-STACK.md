# Technology Stack
**Version:** O5-Model Version 0.x.y  
**Date:** January 14, 2026

## Overview

Orion is built on a modern, cross-platform stack optimized for performance and developer experience.

## Core Framework

### Tauri 2.x
- **Purpose**: Desktop application framework
- **Benefits**: Small binary size, native performance, secure by default
- **Config**: `src-tauri/tauri.conf.json`
- **Build**: `src-tauri/Cargo.toml`

### Frontend Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.x | UI component library |
| **TypeScript** | 5.x | Type-safe JavaScript |
| **Vite** | 5.x | Build tool, dev server |
| **Zustand** | 4.x | State management |
| **Tailwind CSS** | 3.x | Utility-first styling |

### Backend Stack

| Technology | Purpose |
|------------|---------|
| **Rust** | Native backend, performance-critical code |
| **Tauri Core** | IPC, window management, system integration |
| **tokio** | Async runtime |
| **serde** | Serialization/deserialization |

## Key Dependencies

### Frontend (`package.json`)

```json
{
  "dependencies": {
    "@tauri-apps/api": "^2.0.0",
    "react": "^18.2.0",
    "zustand": "^4.4.0",
    "html2canvas": "^1.4.1",
    "katex": "^0.16.9",
    "highlight.js": "^11.9.0",
    "marked": "^11.0.0",
    "xlsx": "^0.18.5"
  }
}
```

### Backend (`Cargo.toml`)

```toml
[dependencies]
tauri = { version = "2.0", features = [...] }
serde = { version = "1.0", features = ["derive"] }
serde_json = "1.0"
tokio = { version = "1.0", features = ["full"] }
regex = "1.10"
walkdir = "2.4"
```

## Build Configuration

### Vite (`vite.config.ts`)
```typescript
export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  server: {
    strictPort: true,
  },
  envPrefix: ['VITE_', 'TAURI_'],
  build: {
    target: ['es2021', 'chrome100', 'safari13'],
    minify: !process.env.TAURI_DEBUG ? 'esbuild' : false,
    sourcemap: !!process.env.TAURI_DEBUG,
  },
});
```

### TypeScript (`tsconfig.json`)
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "strict": true,
    "jsx": "react-jsx",
    "moduleResolution": "bundler"
  }
}
```

## Directory Structure

```
orion/
├── components/          # React components
│   ├── artifacts/       # Artifact renderers
│   ├── chat/           # Chat UI components
│   ├── data/           # Data analyst components
│   ├── editor/         # Code editor components
│   ├── ml/             # ML visualization components
│   ├── specialist/     # Specialist tab components
│   ├── studio/         # Studio feature components
│   ├── ui/             # Shared UI components
│   ├── visualization/  # Chart/plot components
│   └── visualizations/ # Chart type implementations
├── deep-agents-tools/   # LLM tools and agents
│   ├── agent-skills/   # Skill system
│   ├── artifacts/      # Artifact tools
│   ├── context-management/
│   ├── data-tools/     # Statistical tools
│   ├── document-tools/ # Document processing
│   ├── internet-search-tools/
│   ├── ml-tools/       # Machine learning
│   ├── planning-tool/  # Planning system
│   ├── scratchpad/     # Scratchpad tools
│   ├── studio/         # Studio tools
│   └── subagents/      # Subagent system
├── services/           # Business logic
│   ├── specialist/     # Specialist services
│   └── studio/         # Studio services
├── stores/             # Zustand stores
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── src-tauri/          # Rust backend
│   ├── src/
│   │   ├── commands/   # Tauri commands
│   │   └── math/       # Math engine
│   ├── builtin-skills/ # Built-in skill JSONs
│   └── python/         # Python scripts
└── types.ts            # Core type definitions
```

## External Services

### LLM Provider
- **OpenRouter**: Primary LLM gateway
- **Models**: Claude, GPT-4, Gemini, etc.
- **File**: `services/openRouterService.ts`

### Search APIs
| Service | Type | File |
|---------|------|------|
| SerpAPI | Paid | `deep-agents-tools/internet-search-tools/serp-search.ts` |
| Tavily | Paid | `deep-agents-tools/internet-search-tools/tavily-search.ts` |
| Perplexity | Paid | `deep-agents-tools/internet-search-tools/perplexity-search.ts` |
| OpenAlex | Free | `deep-agents-tools/internet-search-tools/openalex-search.ts` |
| Semantic Scholar | Free | `deep-agents-tools/internet-search-tools/semantic-scholar-search.ts` |
| Crossref | Free | `deep-agents-tools/internet-search-tools/crossref-search.ts` |
| arXiv | Free | `deep-agents-tools/internet-search-tools/arxiv-search.ts` |

## Data Format Support

### Statistical Data Import
| Format | Extension | Handler |
|--------|-----------|---------|
| SPSS | `.sav` | `deep-agents-tools/data-tools/format-handlers/spss-reader.ts` |
| SAS | `.sas7bdat` | `deep-agents-tools/data-tools/format-handlers/sas-reader.ts` |
| Stata | `.dta` | `deep-agents-tools/data-tools/format-handlers/stata-reader.ts` |
| R | `.rdata`, `.rds` | `deep-agents-tools/data-tools/format-handlers/rdata-reader.ts` |
| Excel | `.xlsx`, `.xls` | Built-in (xlsx library) |
| CSV | `.csv` | Built-in |

### Export Formats
| Format | Supported Types |
|--------|-----------------|
| JSON | All |
| PNG | Most visual outputs |
| HTML | Interactive content |
| PDF | Cornell notes, documents |
| PPTX | Slides |

## Performance Considerations

### Rust Backend for CPU-Intensive Tasks
- Statistical computations in `src-tauri/src/math/statistics.rs`
- Matrix operations in `src-tauri/src/math/matrix.rs`
- File search in `src-tauri/src/commands/search.rs`

### React Optimization
- Zustand for efficient state updates
- Component-level memoization where needed
- Lazy loading for heavy components

### Memory Management
- Streaming file reads for large files
- Chunked data processing for datasets
- Cleanup on component unmount

## Development Commands

```bash
# Development
npm run tauri dev

# Build
npm run tauri build

# Type checking
npm run typecheck

# Linting
npm run lint
```
