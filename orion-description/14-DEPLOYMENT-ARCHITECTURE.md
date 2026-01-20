# Deployment Architecture
**Version:** O5-Model Version 0.x.y  
**Date:** January 14, 2026

## Overview

Orion is a cross-platform desktop application built with Tauri, producing native binaries for Windows, macOS, and Linux.

## Build Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     BUILD PIPELINE                               │
├─────────────────────────────────────────────────────────────────┤
│  Source Code                                                     │
│  ├── TypeScript/React (components/, services/, ...)            │
│  └── Rust (src-tauri/)                                          │
├─────────────────────────────────────────────────────────────────┤
│  Frontend Build (Vite)                                          │
│  └── npm run build → dist/                                      │
├─────────────────────────────────────────────────────────────────┤
│  Backend Build (Cargo)                                          │
│  └── cargo build --release                                      │
├─────────────────────────────────────────────────────────────────┤
│  Tauri Bundle                                                    │
│  └── npm run tauri build → Platform-specific installers         │
└─────────────────────────────────────────────────────────────────┘
```

## Build Commands

### Development
```bash
# Start development server with hot reload
npm run tauri dev
```

### Production Build
```bash
# Build for current platform
npm run tauri build

# Build with debug symbols
npm run tauri build -- --debug
```

## Platform Outputs

### Windows
```
src-tauri/target/release/bundle/
├── msi/
│   └── Orion_x.x.x_x64_en-US.msi    # MSI installer
└── nsis/
    └── Orion_x.x.x_x64-setup.exe     # NSIS installer
```

### macOS
```
src-tauri/target/release/bundle/
├── dmg/
│   └── Orion_x.x.x_x64.dmg          # DMG disk image
└── macos/
    └── Orion.app                     # Application bundle
```

### Linux
```
src-tauri/target/release/bundle/
├── deb/
│   └── orion_x.x.x_amd64.deb        # Debian package
└── appimage/
    └── Orion_x.x.x_amd64.AppImage   # AppImage
```

## Configuration Files

### tauri.conf.json
**Location:** `src-tauri/tauri.conf.json`

Key sections:
```json
{
  "productName": "Orion",
  "version": "0.1.0",
  "identifier": "com.orion.app",
  "build": {
    "beforeBuildCommand": "npm run build",
    "beforeDevCommand": "npm run dev",
    "frontendDist": "../dist",
    "devUrl": "http://localhost:5173"
  },
  "app": {
    "windows": [
      {
        "title": "Orion",
        "width": 1200,
        "height": 800,
        "resizable": true,
        "fullscreen": false
      }
    ],
    "security": {
      "csp": "default-src 'self'; connect-src 'self' https://openrouter.ai ..."
    }
  },
  "bundle": {
    "active": true,
    "icon": ["icons/32x32.png", "icons/128x128.png", ...],
    "targets": ["msi", "nsis", "dmg", "deb", "appimage"]
  }
}
```

### Cargo.toml
**Location:** `src-tauri/Cargo.toml`

```toml
[package]
name = "orion"
version = "0.1.0"
edition = "2021"

[build-dependencies]
tauri-build = { version = "2.0", features = [] }

[dependencies]
tauri = { version = "2.0", features = ["devtools"] }
serde = { version = "1.0", features = ["derive"] }
serde_json = "1.0"
tokio = { version = "1.0", features = ["full"] }

[profile.release]
strip = true        # Strip symbols for smaller binary
lto = true          # Link-time optimization
opt-level = 3       # Maximum optimization
codegen-units = 1   # Better optimization
```

## Environment Configuration

### Development
- Hot module replacement enabled
- DevTools available
- Verbose logging
- Source maps included

### Production
- Minified JavaScript
- Optimized Rust binary
- No source maps
- Minimal logging

## Update Mechanism

### Current
- Manual download and install
- No auto-update configured

### Future (Planned)
- Tauri's built-in updater
- GitHub Releases integration
- Signature verification

## Application Data

### Per-Project Data
All project data in `.orion/` within project folder:
```
project-folder/
└── .orion/
    ├── chat.json
    ├── settings.json
    ├── instructions.md
    ├── scratchpad/
    ├── studio/
    ├── specialist/
    └── skills/
```

### Global Configuration
Platform-specific locations:
| Platform | Location |
|----------|----------|
| Windows | `%APPDATA%\orion\` |
| macOS | `~/Library/Application Support/orion/` |
| Linux | `~/.config/orion/` |

## Dependencies

### Runtime Dependencies
- WebView2 (Windows)
- WebKit (Linux)
- WKWebView (macOS)

### Build Dependencies
- Node.js 18+
- npm 9+
- Rust 1.70+
- Platform SDKs

## CI/CD Considerations

### GitHub Actions (Recommended)
```yaml
name: Build
on: [push]
jobs:
  build:
    strategy:
      matrix:
        platform: [windows-latest, macos-latest, ubuntu-latest]
    runs-on: ${{ matrix.platform }}
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - uses: dtolnay/rust-toolchain@stable
      - run: npm install
      - run: npm run tauri build
```

## Security Considerations

### Code Signing
- Windows: Microsoft Authenticode
- macOS: Apple Developer ID
- Linux: GPG signing

### Permissions
Tauri capabilities in `src-tauri/capabilities/`:
```json
{
  "permissions": [
    "core:default",
    "fs:read-files",
    "fs:write-files",
    "http:default"
  ]
}
```

## Troubleshooting

### Build Failures
1. **WebView2 not found (Windows)**
   - Install WebView2 runtime
   - Or bundle with installer

2. **Missing libraries (Linux)**
   ```bash
   sudo apt install libwebkit2gtk-4.0-dev libappindicator3-dev
   ```

3. **Code signing errors (macOS)**
   - Ensure valid Developer ID
   - Check notarization status

### Performance Issues
- Check for debug symbols in release
- Verify LTO is enabled
- Profile with `cargo flamegraph`
