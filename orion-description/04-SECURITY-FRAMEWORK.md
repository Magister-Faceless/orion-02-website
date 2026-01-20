# Security Framework
**Version:** O5-Model Version 0.x.y  
**Date:** January 14, 2026

## Overview

Orion implements a production-grade security framework designed for SOC 2 Type II and GDPR compliance readiness.

## Security Architecture

```
┌────────────────────────────────────────────────────────────────┐
│                    SECURITY LAYERS                              │
├────────────────────────────────────────────────────────────────┤
│  Application Layer                                              │
│  ├── Input Validation (all user inputs sanitized)              │
│  ├── Rate Limiting (API call throttling)                       │
│  └── Session Management (timeout, secure tokens)               │
├────────────────────────────────────────────────────────────────┤
│  Data Layer                                                     │
│  ├── AES-256-GCM Encryption (API keys at rest)                 │
│  ├── Secure Memory (3-pass overwrite on cleanup)               │
│  └── Hardware Binding (machine-specific key derivation)        │
├────────────────────────────────────────────────────────────────┤
│  Transport Layer                                                │
│  ├── TLS 1.3 (all external API calls)                          │
│  └── Certificate Pinning (critical endpoints)                  │
├────────────────────────────────────────────────────────────────┤
│  System Layer                                                   │
│  ├── Tauri Sandboxing (restricted file access)                 │
│  ├── CSP (Content Security Policy)                             │
│  └── Process Isolation (UI/Backend separation)                 │
└────────────────────────────────────────────────────────────────┘
```

## Key Security Components

### 1. SecureApiKeyCache
**File:** `services/apiKeyCache.ts`

Provides secure in-memory storage for API keys:
```typescript
class SecureApiKeyCache {
  private cache: Map<string, Uint8Array>;
  private lastAccess: Map<string, number>;
  
  // 3-pass secure memory wiping
  private secureWipe(data: Uint8Array): void {
    // Pass 1: All zeros
    data.fill(0x00);
    // Pass 2: All ones
    data.fill(0xFF);
    // Pass 3: Random data
    crypto.getRandomValues(data);
  }
  
  // Auto-cleanup after 30 minutes of inactivity
  private readonly CACHE_TTL = 30 * 60 * 1000;
}
```

### 2. SessionEncryptionService
**File:** `utils/sessionEncryption.ts`

Hardware-bound session encryption:
```typescript
class SessionEncryptionService {
  // Derives key from hardware identifiers
  private async deriveSessionKey(): Promise<CryptoKey> {
    const hardwareId = await this.getHardwareIdentifier();
    const salt = await this.getSessionSalt();
    
    return crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
      await crypto.subtle.importKey('raw', hardwareId, 'PBKDF2', false, ['deriveKey']),
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }
}
```

### 3. SecurityAuditLogger
**File:** `services/securityAuditLogger.ts`

Comprehensive security event logging:
```typescript
interface SecurityEvent {
  timestamp: string;
  eventType: SecurityEventType;
  severity: 'info' | 'warning' | 'critical';
  details: Record<string, any>;
  userId?: string;
  sessionId?: string;
}

// Event types logged:
// - API_KEY_ACCESS, API_KEY_DECRYPTION
// - AUTH_SUCCESS, AUTH_FAILURE
// - FILE_ACCESS, FILE_MODIFICATION
// - RATE_LIMIT_EXCEEDED
// - SECURITY_VIOLATION
```

### 4. Rate Limiter
**File:** `services/rateLimiter.ts`

Prevents API abuse:
```typescript
class RateLimiter {
  private readonly limits = {
    openrouter: { requests: 60, windowMs: 60000 },
    search: { requests: 30, windowMs: 60000 },
    file: { requests: 100, windowMs: 60000 }
  };
  
  async checkLimit(category: string): Promise<boolean>;
  async recordRequest(category: string): void;
}
```

## File System Security

### Tauri Sandboxing
File operations are restricted to the project directory:
```rust
// src-tauri/src/fs_gateway.rs
fn validate_path(project_root: &Path, relative_path: &str) -> Result<PathBuf> {
    let full_path = project_root.join(relative_path).canonicalize()?;
    
    // Ensure path doesn't escape project directory
    if !full_path.starts_with(project_root) {
        return Err(Error::SecurityViolation("Path traversal attempt"));
    }
    
    Ok(full_path)
}
```

### Allowed Operations
| Command | Scope |
|---------|-------|
| `read_project_file` | Project directory only |
| `write_project_file` | Project directory only |
| `list_project_dir` | Project directory only |
| `delete_project_item` | Project directory only |
| `search_project_fast` | Project directory only |

## API Key Security

### Encryption at Rest
```typescript
// AES-256-GCM encryption
async function encryptApiKey(key: string): Promise<EncryptedData> {
  const sessionKey = await sessionEncryption.getKey();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  
  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    sessionKey,
    new TextEncoder().encode(key)
  );
  
  return { ciphertext: encrypted, iv };
}
```

### Key Access Flow
```
User enters API key
    ↓
Validate format
    ↓
Encrypt with session key
    ↓
Store in SecureApiKeyCache
    ↓
Write encrypted to disk (.orion/settings.json)
    ↓
On access: decrypt → use → secure wipe from memory
```

## Content Security Policy

Defined in `src-tauri/tauri.conf.json`:
```json
{
  "security": {
    "csp": {
      "default-src": "'self'",
      "script-src": "'self'",
      "connect-src": "'self' https://openrouter.ai https://api.tavily.com ...",
      "img-src": "'self' data: https:",
      "style-src": "'self' 'unsafe-inline'"
    }
  }
}
```

## Security Best Practices

### For Developers
1. **Never log API keys** - Use `[REDACTED]` placeholders
2. **Validate all inputs** - Both client and server side
3. **Use invoke() for file ops** - Never direct filesystem access
4. **Clean up sensitive data** - Call secure wipe on disposal

### For Users
1. **Keep API keys private** - Never share `.orion/settings.json`
2. **Use strong keys** - API keys should have sufficient entropy
3. **Regular key rotation** - Rotate keys periodically
4. **Project isolation** - Each project has isolated settings

## Audit Trail

Security events are logged to:
- Console (development)
- `.orion/audit.log` (if enabled)
- System log (production builds)

Sample audit log entry:
```json
{
  "timestamp": "2026-01-14T10:30:00Z",
  "eventType": "API_KEY_ACCESS",
  "severity": "info",
  "details": {
    "keyType": "openRouterApiKey",
    "action": "decrypt",
    "success": true
  },
  "sessionId": "abc123..."
}
```

## Compliance Readiness

| Framework | Status | Notes |
|-----------|--------|-------|
| SOC 2 Type II | Ready | Audit logging, encryption, access controls |
| GDPR | Ready | Data minimization, user consent, data portability |
| HIPAA | Partial | Would need BAA, additional encryption |
