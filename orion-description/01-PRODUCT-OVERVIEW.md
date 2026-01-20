# Orion Product Overview
**Version:** O5-Model Version 0.x.y  
**Date:** January 14, 2026

## What is Orion?

Orion is an AI-powered Integrated Development Environment (IDE) designed for **long-horizon cognitive tasks**. Unlike traditional IDEs focused on code editing, Orion combines:

- **Deep Agent System**: Hierarchical AI agents that can plan, delegate, and execute complex multi-step tasks
- **Knowledge Tools**: 80+ specialized tools for research, analysis, and content creation
- **Data Analysis Platform**: Statistical engine with ML capabilities and AI-powered insights
- **Studio System**: Visual content generation (slides, diagrams, charts)
- **Disk-First Architecture**: All data persisted to filesystem for transparency and portability

## Target Users

| User Type | Primary Use Cases |
|-----------|-------------------|
| **Researchers** | Literature review, data analysis, academic writing |
| **Data Scientists** | Statistical analysis, ML model building, visualization |
| **Engineers** | Code review, documentation, architecture analysis |
| **Content Creators** | Presentations, reports, visual content |
| **Knowledge Workers** | Note-taking, organization, synthesis |

## Core Capabilities

### 1. Hierarchical Agent System
```
Supervisor Agent (planning, orchestration)
    ├── Researcher Subagent (internet search, literature)
    ├── Writer Subagent (content creation)
    ├── Coder Subagent (code generation, review)
    ├── Reviewer Subagent (quality assurance)
    └── Analyst Subagent (data analysis)
```

### 2. Data Analyst System (NEW - January 2026)
- **15 Statistical Analyses**: Descriptive, correlation, regression, ANOVA, time series, PCA, etc.
- **ML Capabilities**: Supervised (Logistic Regression, Random Forest, KNN) and Unsupervised (K-means, DBSCAN)
- **Data Import**: SPSS (.sav), SAS (.sas7bdat), Stata (.dta), R (.rdata), Excel, CSV
- **25+ Visualizations**: Scatter, box, histogram, heatmap, violin, and more
- **AI Insights**: Per-analysis AI-generated insights using dataset queries

### 3. Studio Features
18 studio types for visual content:
- Presentations: `slides`, `infographic`
- Note-taking: `cornell`, `zettelkasten`
- Diagrams: `mindmap`, `mermaid`, `concept-map`, `knowledge-graph`
- Learning: `quiz`, `flashcard`
- Analysis: `timeline`, `decision-matrix`, `argument-map`, `literature-review`
- Data: `chart`, `3d-model`
- Documents: `summary`, `document-structure`

### 4. Internet Search Integration
- **Paid APIs**: SerpAPI, Tavily, Perplexity
- **Free Academic**: OpenAlex, Semantic Scholar, Crossref, Unpaywall, arXiv
- **CORE API**: Access to 250M+ academic papers

### 5. Document Processing
- **OCR**: Vision-based document extraction
- **PDF Export**: Semantic pagination for clean outputs
- **Large Document Handling**: `map_document_structure` tool for documents too large for context

## Key Files

| File | Purpose |
|------|---------|
| `App.tsx` | Main application entry point |
| `deep-agents-tools/orion-system-prompt.ts` | LLM behavior instructions |
| `types.ts` | Core TypeScript type definitions |
| `stores/useEditorStore.ts` | Tab and editor state |
| `services/openRouterService.ts` | LLM API communication |

## Architecture Philosophy

### Disk-First Design
- All project data stored in `.orion/` directory within project folder
- JSON-based storage for portability
- No hidden cloud synchronization
- User owns and controls all data

### Progressive Skill Disclosure
- Base capabilities available immediately
- Built-in skills expand functionality per project
- Custom skills can be created and shared

### Tool-Using Agents
- LLM-driven tool selection and execution
- Structured JSON schemas define tool interfaces
- Handlers execute tool logic with validation

## Project Structure

When a user creates a project, Orion creates:
```
project-folder/
├── .orion/
│   ├── chat.json          # Conversation history
│   ├── settings.json      # Project settings
│   ├── instructions.md    # User-defined rules
│   ├── scratchpad/        # Agent working memory
│   ├── studio/            # Studio outputs
│   ├── specialist/        # Specialist outputs
│   │   ├── project/       # Project analysis saves
│   │   └── data/          # Data analysis saves
│   └── skills/            # Custom skills
└── [user files]
```

## Current Limitations

1. **Single User**: Desktop application, no collaboration features
2. **Local LLM**: Requires OpenRouter API key (no local model support yet)
3. **Memory**: Long conversations may hit context limits
4. **Performance**: Large datasets (100K+ rows) may be slow

## Future Directions

- Local LLM support (Ollama integration)
- Real-time collaboration
- Plugin marketplace
- Mobile companion app
