# OJS Replay Studio

![labs](https://img.shields.io/badge/OJS-Labs-blueviolet)

> **Part of [OJS Labs](../STABILITY.md#ojs-labs)** — forward-looking R&D, not part of the core release train.

Visual job execution viewer, debugger, and shadow-replay engine for Open Job Spec.

## Overview

Replay Studio lets you inspect, step through, and re-execute recorded job traces.
It integrates with the OJS SDK recorders (Go, JS, Python, Java, Rust, Ruby, .NET, PHP)
to capture execution traces and replay them in a browser-based UI.

## Features

- **Execution Timeline** — step-by-step visualization of every function call
- **Source Viewer** — syntax-highlighted source code with line-level highlighting via source maps
- **Replay Controls** — step forward/back, breakpoints, variable speed playback
- **Shadow Replay Engine** — re-execute traces against current code, diff outputs
- **Divergence Detection** — highlights behavioral changes between recorded and replayed execution

## Quick Start

```bash
npm install
npm run dev
```

## Architecture

```
src/
  api/
    types.ts        # Core type definitions
    replay.ts       # Shadow replay engine
  components/
    ExecutionTimeline.tsx
    SourceViewer.tsx
    ReplayControls.tsx
  App.tsx           # Main application shell
```

## Status

**M6 P1 prototype** — UI shell with demo data. Production features planned:
- V8 isolate / WASI sandbox for re-execution
- Real-time trace streaming from running workers
- VSCode and JetBrains IDE integration
- Collaborative replay sessions

## License

Apache-2.0
