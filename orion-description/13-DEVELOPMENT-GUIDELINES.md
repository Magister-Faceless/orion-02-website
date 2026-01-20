# Development Guidelines
**Version:** O5-Model Version 0.x.y  
**Date:** January 14, 2026

## Overview

This document provides guidelines for developing and contributing to Orion.

## Project Structure

```
orion/
├── App.tsx                 # Root component
├── index.tsx               # Entry point
├── types.ts                # Core type definitions
├── constants.ts            # Application constants
│
├── components/             # React UI components
│   ├── chat/              # Chat interface
│   ├── data/              # Data analyst components
│   ├── editor/            # Editor components
│   ├── ml/                # ML visualization
│   ├── specialist/        # Specialist panels
│   ├── studio/            # Studio renderers
│   ├── ui/                # Shared UI components
│   └── visualization/     # Chart components
│
├── deep-agents-tools/      # LLM tools and agents
│   ├── agent-skills/      # Skill system
│   ├── data-tools/        # Statistical tools
│   ├── document-tools/    # Document processing
│   ├── internet-search-tools/
│   ├── ml-tools/          # Machine learning
│   ├── planning-tool/     # Planning system
│   ├── scratchpad/        # Working memory
│   ├── studio/            # Studio tools
│   └── subagents/         # Subagent system
│
├── services/               # Business logic
│   ├── specialist/        # Specialist services
│   └── studio/            # Studio services
│
├── stores/                 # Zustand stores
├── hooks/                  # Custom React hooks
├── utils/                  # Utility functions
│
└── src-tauri/              # Rust backend
    ├── src/
    │   ├── commands/      # Tauri commands
    │   └── math/          # Math engine
    └── builtin-skills/    # Built-in skill JSONs
```

## Code Style

### TypeScript
- Strict mode enabled
- Prefer `const` over `let`
- Use explicit typing (avoid `any` when possible)
- Prefer interfaces over type aliases for objects
- Use async/await over callbacks

```typescript
// Good
interface UserData {
  id: string;
  name: string;
}

const fetchUser = async (id: string): Promise<UserData> => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

// Avoid
const fetchUser = (id) => {
  return api.get('/users/' + id).then(r => r.data);
};
```

### React Components
- Functional components only
- Use hooks for state and effects
- Prefer composition over inheritance
- Keep components focused and small

```typescript
// Good
const UserCard: React.FC<{ user: User }> = ({ user }) => {
  return (
    <div className="user-card">
      <Avatar src={user.avatar} />
      <UserInfo user={user} />
    </div>
  );
};

// Avoid
class UserCard extends React.Component { ... }
```

### Naming Conventions
| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `UserProfile.tsx` |
| Functions | camelCase | `fetchUserData` |
| Constants | UPPER_SNAKE | `MAX_FILE_SIZE` |
| Types/Interfaces | PascalCase | `interface UserData` |
| Files (components) | PascalCase | `DataImportWizard.tsx` |
| Files (utilities) | camelCase | `formatDate.ts` |

## File Organization

### Component Files
```
components/feature/
├── FeatureComponent.tsx    # Main component
├── FeatureSubPart.tsx      # Sub-component
├── types.ts                # Local types
├── utils.ts                # Local utilities
└── index.ts                # Exports
```

### Service Files
```
services/
├── featureService.ts       # Main service
├── featureService.test.ts  # Tests
└── types.ts                # Service types
```

## Error Handling

### Service Layer
```typescript
export const fetchData = async (): Promise<Result<Data>> => {
  try {
    const response = await api.get('/data');
    return { success: true, data: response.data };
  } catch (error) {
    console.error('Failed to fetch data:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    };
  }
};
```

### Component Layer
```typescript
const DataComponent: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  
  const loadData = async () => {
    const result = await fetchData();
    if (!result.success) {
      setError(result.error);
      return;
    }
    setData(result.data);
  };
  
  if (error) {
    return <ErrorDisplay message={error} onRetry={loadData} />;
  }
  // ...
};
```

## Testing

### Test File Location
- Unit tests: Same directory as source file
- Integration tests: `__tests__/` directory

### Test Naming
```typescript
// featureService.test.ts
describe('FeatureService', () => {
  describe('fetchData', () => {
    it('should return data on success', async () => { ... });
    it('should handle network errors', async () => { ... });
  });
});
```

## Adding New Features

### 1. Adding a New Tool
See [09-TOOL-SYSTEM.md](./09-TOOL-SYSTEM.md) for tool creation.

### 2. Adding a Studio Type
1. Add type to `StudioType` in `services/studio/types.ts`
2. Add data structure in `types.ts`
3. Create renderer in `components/studio/`
4. Add export formats in `ExportMenu.tsx`
5. Add tool declaration if AI-creatable

### 3. Adding a Specialist Type
1. Define output type in `services/specialist/types.ts`
2. Create renderer component
3. Add to `SpecialistTab.tsx` routing
4. Update storage service if needed

## Git Workflow

### Branch Naming
```
feature/description-here
fix/issue-description
refactor/what-changed
```

### Commit Messages
```
feat: Add data import wizard
fix: Resolve PDF export pagination issue
refactor: Simplify tool registration
docs: Update API documentation
```

### DO NOT
- Commit directly to main
- Push without testing
- Include API keys or secrets
- Commit `.orion/` directories

## Documentation

### Code Comments
```typescript
/**
 * Generates AI insights for analysis results.
 * @param results - Statistical analysis results from Rust backend
 * @param data - Raw dataset for query tool
 * @param settings - OpenRouter API settings
 * @returns Per-analysis AI insights
 */
export const generatePerAnalysisInsights = async (
  results: AnalysisResult[],
  data: any[],
  settings: Settings
): Promise<PerAnalysisAIResult[]> => { ... };
```

### Development Notes
After completing features, document in:
```
ORION-O5-VERSION-0/3.DEVELOPMENT/NN-feature-name.md
```

Include:
- Date and branch
- Files modified
- Key changes
- Testing notes
- Known issues

## Performance Guidelines

### React Optimization
- Memoize expensive computations
- Use `useMemo` and `useCallback` appropriately
- Avoid unnecessary re-renders
- Lazy load heavy components

```typescript
const MemoizedChart = React.memo(ChartComponent);

const expensiveValue = useMemo(
  () => computeExpensiveValue(data),
  [data]
);
```

### Rust for Heavy Computation
Move CPU-intensive work to Rust:
- Statistical calculations
- Matrix operations
- File search
- Data parsing

## Security Guidelines

1. **Never log sensitive data** (API keys, passwords)
2. **Validate all inputs** from Tauri commands
3. **Use invoke()** for file operations
4. **Sanitize user input** before display
5. **Follow CSP** restrictions

## Debugging

### Frontend
```typescript
console.log('[Component] State:', state);
console.error('[Service] Error:', error);
```

### Rust
```rust
println!("[Command] Processing: {:?}", input);
eprintln!("[Error] Failed: {}", e);
```

### Tauri DevTools
- Open with F12 in development
- Check Network tab for API calls
- Check Console for errors
