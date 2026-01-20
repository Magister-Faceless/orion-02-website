# API Key Management
**Version:** O5-Model Version 0.x.y  
**Date:** January 14, 2026

## Overview

Orion requires API keys for LLM access (OpenRouter) and optional search services. This document covers secure key storage, retrieval, and management.

## Key Types

| Key | Required | Purpose | Settings Field |
|-----|----------|---------|----------------|
| OpenRouter | **Yes** | LLM access | `openRouterApiKey` |
| SerpAPI | No | Google Search | `serpApiKey` |
| Tavily | No | Web Search | `tavilyApiKey` |
| Perplexity | No | AI Search | `perplexityApiKey` |
| CORE | No | Academic Papers | `coreApiKey` |

## Storage Location

Keys are stored in:
```
project-folder/.orion/settings.json
```

Example structure:
```json
{
  "openRouterApiKey": "sk-or-v1-...",
  "model": "anthropic/claude-3.5-sonnet",
  "temperature": 0.7,
  "serpApiKey": "...",
  "enableSerpSearch": true
}
```

## Key Service Architecture

### ApiKeyService
**File:** `services/apiKeyService.ts`

Primary interface for key operations:
```typescript
class ApiKeyService {
  // Get decrypted key (or raw if encryption disabled)
  async getApiKey(keyName: string): Promise<string | null>;
  
  // Store key (encrypts if encryption enabled)
  async setApiKey(keyName: string, value: string): Promise<void>;
  
  // Check if key exists
  async hasApiKey(keyName: string): Promise<boolean>;
  
  // Remove key
  async removeApiKey(keyName: string): Promise<void>;
}

export const apiKeyService = new ApiKeyService();
```

### Usage Pattern
```typescript
// In services/openRouterService.ts
import { apiKeyService } from './apiKeyService';

export const chatCompletion = async (messages, settings, tools) => {
  // Get key through service (handles decryption)
  const apiKey = await apiKeyService.getApiKey('openRouterApiKey');
  
  if (!apiKey) {
    throw new Error('OpenRouter API key not configured');
  }
  
  // Use key for API call
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ messages, model: settings.model, tools })
  });
  
  return response.json();
};
```

## Key Validation

### OpenRouter Key Format
```typescript
const validateOpenRouterKey = (key: string): boolean => {
  // Must start with 'sk-or-v1-'
  return /^sk-or-v1-[a-zA-Z0-9]{64}$/.test(key);
};
```

### Validation Flow
```
User enters key in Settings Modal
    ↓
Format validation (client-side)
    ↓
Test API call (optional, validates with provider)
    ↓
Encrypt key
    ↓
Store in settings.json
    ↓
Clear from input field
```

## Settings Modal Integration

**File:** `components/SettingsModal.tsx`

Key input handling:
```typescript
const handleSaveSettings = async () => {
  // Validate required keys
  if (!settings.openRouterApiKey) {
    setError('OpenRouter API key is required');
    return;
  }
  
  // Store keys through service
  await apiKeyService.setApiKey('openRouterApiKey', settings.openRouterApiKey);
  
  // Store non-sensitive settings
  await projectGateway.saveSettings({
    model: settings.model,
    temperature: settings.temperature,
    // ... other non-key settings
  });
};
```

## Feature Flags

Search tools are only available if both:
1. API key is configured
2. Feature is enabled in settings

```typescript
// Settings interface (types.ts)
interface Settings {
  // Keys
  serpApiKey?: string;
  tavilyApiKey?: string;
  
  // Enable flags
  enableSerpSearch?: boolean;
  enableTavilySearch?: boolean;
  
  // Tool only works if: key exists AND enabled === true
}
```

## Tool Availability Check

**File:** `deep-agents-tools/internet-search-tools/search-availability.ts`

```typescript
export const getAvailableSearchTools = async (settings: Settings) => {
  const tools = [];
  
  if (settings.serpApiKey && settings.enableSerpSearch) {
    tools.push(serpSearchTool);
  }
  
  if (settings.tavilyApiKey && settings.enableTavilySearch) {
    tools.push(tavilySearchTool);
  }
  
  // Free tools (no key required)
  if (settings.enableOpenAlex) {
    tools.push(...openAlexTools);
  }
  
  return tools;
};
```

## Security Considerations

### DO
- Use `apiKeyService.getApiKey()` for all key access
- Clear key from memory after use
- Log key access events (without the key value)
- Validate key format before storing

### DON'T
- Store keys in plain text logs
- Pass keys through URL parameters
- Include keys in error messages
- Share settings.json files

## Troubleshooting

### "API key not found" Error
1. Check `settings.json` exists in `.orion/`
2. Verify key is saved (not just entered)
3. Check for encryption/decryption issues

### "Invalid API key" from Provider
1. Verify key is correct (copy-paste carefully)
2. Check key hasn't expired
3. Verify key has required permissions
4. Check provider's usage limits

### Key Not Persisting
1. Check file write permissions
2. Verify `.orion/` directory exists
3. Check for JSON parsing errors in settings.json
