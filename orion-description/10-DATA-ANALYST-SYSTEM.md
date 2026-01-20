# Data Analyst System
**Version:** O5-Model Version 0.x.y  
**Date:** January 14, 2026  
**Status:** NEW - Implemented January 2026

## Overview

The Data Analyst System is a comprehensive statistical analysis and machine learning platform integrated into Orion. It provides:

- **15 Statistical Analyses** via Rust backend
- **Data Import** from SPSS, SAS, Stata, R, Excel, CSV
- **25+ Visualization Types** with Canvas rendering
- **Machine Learning** (supervised and unsupervised)
- **AI-Powered Insights** (Stage 5) with dataset querying

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                   DATA ANALYST SYSTEM                            │
├─────────────────────────────────────────────────────────────────┤
│  UI Layer (React)                                                │
│  ├── AdvancedDataAnalyst.tsx    # Main analysis interface       │
│  ├── DataImportWizard.tsx       # Data loading wizard           │
│  ├── DataPreview.tsx            # Data table display            │
│  ├── ChartEngine.tsx            # Visualization rendering       │
│  └── ML Components              # Model training/validation     │
├─────────────────────────────────────────────────────────────────┤
│  Service Layer (TypeScript)                                      │
│  ├── aiAnalysisService.ts       # AI insight generation         │
│  ├── statistical-engine.ts      # Analysis orchestration        │
│  └── format-handlers/*          # Data import parsers           │
├─────────────────────────────────────────────────────────────────┤
│  Compute Layer (Rust)                                            │
│  ├── src/math/statistics.rs     # Core statistical algorithms   │
│  └── src/math/matrix.rs         # Linear algebra operations     │
└─────────────────────────────────────────────────────────────────┘
```

## Statistical Analyses (15 Types)

### Basic Statistics
| Analysis | Description | Key Outputs |
|----------|-------------|-------------|
| **Descriptive** | Central tendency, dispersion | Mean, median, std dev, skewness |
| **Correlation** | Pearson correlation | Correlation matrix, p-values |
| **Regression** | Linear regression | Coefficients, R², residuals |

### Hypothesis Testing
| Analysis | Description | Key Outputs |
|----------|-------------|-------------|
| **T-Test** | Two-group comparison | t-statistic, p-value, effect size |
| **ANOVA** | Multi-group comparison | F-statistic, p-value, effect size |
| **Chi-Square** | Categorical association | χ² value, p-value |

### Advanced Analysis
| Analysis | Description | Key Outputs |
|----------|-------------|-------------|
| **TimeSeries** | Temporal patterns | Seasonality, stationarity |
| **PCA** | Dimensionality reduction | Components, variance explained |
| **OutlierDetection** | Anomaly detection | IQR outliers, Z-score outliers |
| **DistributionFitting** | Distribution matching | Normal params, goodness of fit |

### Numerical Methods
| Analysis | Description | Key Outputs |
|----------|-------------|-------------|
| **MatrixOperations** | Linear algebra | Correlation matrix, determinant |
| **LinearSystemSolver** | Equation solving | Solutions, residuals |
| **NumericalIntegration** | Area under curve | Integral values |
| **RootFinding** | Zero crossings | Root locations |
| **Optimization** | Min/max finding | Optimal values |

## Data Import

### Supported Formats
| Format | Extension | Handler |
|--------|-----------|---------|
| SPSS | `.sav` | `spss-reader.ts` |
| SAS | `.sas7bdat` | `sas-reader.ts` |
| Stata | `.dta` | `stata-reader.ts` |
| R | `.rdata`, `.rds` | `rdata-reader.ts` |
| Excel | `.xlsx`, `.xls` | Built-in (xlsx) |
| CSV | `.csv` | Built-in |

### Format Detection
**File:** `deep-agents-tools/data-tools/format-handlers/FormatDetector.ts`

```typescript
export const detectFormat = (filename: string, buffer: ArrayBuffer): DataFormat => {
  const ext = filename.split('.').pop()?.toLowerCase();
  
  // Check magic bytes for binary formats
  const header = new Uint8Array(buffer.slice(0, 8));
  
  if (isSPSSFormat(header)) return 'spss';
  if (isSASFormat(header)) return 'sas';
  if (isStataFormat(header)) return 'stata';
  
  // Extension-based fallback
  switch (ext) {
    case 'csv': return 'csv';
    case 'xlsx': case 'xls': return 'excel';
    default: return 'unknown';
  }
};
```

### Import Wizard
**File:** `components/data/DataImportWizard.tsx`

3-step process:
1. **Select File** - Drag-drop or file picker
2. **Configure** - Column types, missing value handling
3. **Preview** - Verify data before import

## Visualization System

### Chart Types (25+)
**File:** `components/visualization/PlotTypes.ts`

```typescript
export type ChartType =
  // Basic
  | 'scatter' | 'line' | 'bar' | 'area' | 'pie'
  // Statistical
  | 'box' | 'violin' | 'histogram' | 'density'
  // Relationships
  | 'heatmap' | 'correlation-matrix' | 'bubble'
  // Distribution
  | 'qq-plot' | 'cdf' | 'kde'
  // Time Series
  | 'time-series' | 'candlestick'
  // Categorical
  | 'grouped-bar' | 'stacked-bar' | 'mosaic'
  // Advanced
  | 'parallel-coordinates' | 'radar' | 'funnel'
  | 'treemap' | 'sankey';
```

### Chart Engine
**File:** `components/visualization/ChartEngine.tsx`

Canvas-based rendering:
```typescript
const ChartEngine: React.FC<ChartProps> = ({ type, data, options }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    
    const renderer = getRenderer(type);
    renderer.draw(ctx, data, options);
  }, [type, data, options]);
  
  return <canvas ref={canvasRef} width={options.width} height={options.height} />;
};
```

## Machine Learning

### Supervised Learning
**File:** `deep-agents-tools/ml-tools/supervised-learning.ts`

| Algorithm | Type | Use Case |
|-----------|------|----------|
| Logistic Regression | Classification | Binary outcomes |
| Random Forest | Classification/Regression | Feature importance |
| KNN | Classification | Pattern recognition |
| Linear Regression | Regression | Continuous prediction |

```typescript
export const trainSupervisedModel = async ({
  algorithm,
  features,
  target,
  trainTestSplit = 0.8,
  hyperparameters
}: SupervisedModelConfig): Promise<ModelResult> => {
  // Split data
  const { train, test } = splitData(features, target, trainTestSplit);
  
  // Train model
  const model = await trainModel(algorithm, train, hyperparameters);
  
  // Evaluate
  const predictions = model.predict(test.features);
  const metrics = calculateMetrics(predictions, test.target, algorithm);
  
  return { model, metrics, featureImportance: model.getFeatureImportance() };
};
```

### Unsupervised Learning
**File:** `deep-agents-tools/ml-tools/unsupervised-learning.ts`

| Algorithm | Type | Use Case |
|-----------|------|----------|
| K-Means | Clustering | Customer segmentation |
| DBSCAN | Clustering | Anomaly detection |
| Hierarchical | Clustering | Taxonomy building |
| PCA | Dimensionality Reduction | Feature reduction |

### Feature Selection
**File:** `deep-agents-tools/ml-tools/feature-selection.ts`

| Method | Description |
|--------|-------------|
| Variance Threshold | Remove low-variance features |
| Correlation Filter | Remove highly correlated features |
| RFE | Recursive feature elimination |

## AI-Powered Insights (Stage 5)

### Architecture
**File:** `services/aiAnalysisService.ts`

```typescript
// 3-Phase Workflow
export type AIGenerationPhase = 
  | 'idle'           // Not started
  | 'rust'           // Running Rust analyses (0-50%)
  | 'per-analysis-ai'// Generating per-analysis insights (50-80%)
  | 'synthesis'      // Creating comprehensive synthesis (85-100%)
  | 'complete'       // Done
  | 'error';         // Failed
```

### Per-Analysis Insights
Each of the 15 analyses gets AI-generated insights:

```typescript
export interface PerAnalysisAIResult {
  analysis_type: string;      // e.g., "Descriptive", "Correlation"
  insights: string[];         // 3-4 specific insights
  recommendations: string[];  // 2-3 actionable recommendations
  queries_used: number;       // Dataset queries made
  generation_time_ms: number;
  error?: string;
  is_fallback?: boolean;      // True if using Rust fallback
}
```

### Dataset Query Tool
AI can query the dataset for validation:

```typescript
export const createDatasetQueryTool = (data: any[], datasetInfo: DatasetInfo) => ({
  type: 'function',
  function: {
    name: 'query_dataset',
    description: 'Query the dataset to validate findings',
    parameters: {
      type: 'object',
      properties: {
        query_type: {
          type: 'string',
          enum: ['sample_rows', 'column_stats', 'value_counts', 'filter_data', 'correlation_check']
        },
        column: { type: 'string' },
        limit: { type: 'number' }
      }
    }
  }
});
```

### Comprehensive Synthesis
After per-analysis insights, a synthesis is generated:

```typescript
export interface ComprehensiveSynthesis {
  executive_summary: string;       // 2-3 paragraph overview
  key_findings: string[];          // Top 5-7 findings
  cross_analysis_patterns: string[];// Patterns across analyses
  top_recommendations: string[];   // 3-5 recommendations
  data_quality_notes: string[];    // Issues found
  total_queries_used: number;
  generation_time_ms: number;
}
```

### Type-Specific Prompts
**File:** `services/aiAnalysisService.ts` (ANALYSIS_TYPE_PROMPTS)

Each analysis type has specialized prompts:
```typescript
const ANALYSIS_TYPE_PROMPTS: Record<string, AnalysisPromptConfig> = {
  'Descriptive': {
    context: 'ANALYSIS TYPE: Descriptive Statistics\n...',
    buildUserPrompt: (results, datasetInfo) => '...'
  },
  'Correlation': {
    context: 'ANALYSIS TYPE: Correlation Analysis\n...',
    buildUserPrompt: (results, datasetInfo) => '...'
  },
  // ... 15 total
};
```

## UI Components

### AdvancedDataAnalyst
**File:** `components/data/AdvancedDataAnalyst.tsx` (70.6KB)

Main interface with:
- Data import/preview
- Analysis selection
- Results rendering
- AI insight display
- Visualization gallery

### State Management
```typescript
// Key state variables
const [data, setData] = useState<any[]>([]);
const [analysisResults, setAnalysisResults] = useState<AnalysisResult[]>([]);
const [aiGenerationPhase, setAiGenerationPhase] = useState<AIGenerationPhase>('idle');
const [perAnalysisAIResults, setPerAnalysisAIResults] = useState<Record<string, PerAnalysisAIResult>>({});
const [comprehensiveSynthesis, setComprehensiveSynthesis] = useState<ComprehensiveSynthesis | null>(null);
```

### ML Components
**File:** `components/ml/ModelValidation.tsx`
- Cross-validation display
- Metrics visualization
- Confusion matrix

**File:** `components/ml/ModelComparison.tsx`
- Side-by-side model comparison
- Performance charts

## Rust Backend

### Statistics Module
**File:** `src-tauri/src/math/statistics.rs` (40.6KB)

Core algorithms:
- Descriptive statistics
- Correlation calculations
- Regression fitting
- Hypothesis tests
- Distribution fitting

### Matrix Module
**File:** `src-tauri/src/math/matrix.rs` (25.2KB)

Linear algebra:
- Matrix operations
- Eigenvalue decomposition
- System solving
- PCA computation

### Tauri Command
```rust
#[tauri::command]
pub async fn run_statistical_analysis(
    data: Vec<Vec<f64>>,
    column_names: Vec<String>,
    analysis_types: Vec<String>
) -> Result<AnalysisResults, String> {
    // Execute requested analyses
    let results = statistics::run_analyses(&data, &column_names, &analysis_types)?;
    Ok(results)
}
```

## Key Files Reference

| File | Size | Purpose |
|------|------|---------|
| `components/data/AdvancedDataAnalyst.tsx` | 70.6KB | Main UI |
| `services/aiAnalysisService.ts` | 1311 lines | AI insights |
| `src-tauri/src/math/statistics.rs` | 40.6KB | Rust stats |
| `src-tauri/src/math/matrix.rs` | 25.2KB | Linear algebra |
| `deep-agents-tools/data-tools/statistical-engine.ts` | 10.9KB | Orchestration |
| `deep-agents-tools/ml-tools/supervised-learning.ts` | 32.0KB | ML training |
| `components/visualization/ChartEngine.tsx` | 22.4KB | Charts |
