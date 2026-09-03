# OJS Replay Studio

![labs](https://img.shields.io/badge/OJS-Labs-blueviolet)

> **Part of [OJS Labs](https://github.com/openjobspec/openjobspec/blob/main/STABILITY.md#ojs-labs)** — forward-looking R&D, not part of the core release train.
>
> **Experimental support boundary:** this source prototype has no
> production-readiness, compatibility, or release-support commitment.
> Maintenance is best-effort; report vulnerabilities privately as described
> in [SECURITY.md](SECURITY.md).

Visual job execution viewer, debugger, and shadow-replay engine for Open Job Spec.

## Overview

Replay Studio lets you inspect, step through, and re-execute recorded job traces.
It integrates with the OJS SDK recorders (Go, JS, Python, Java, Rust, Ruby, .NET, PHP)
to capture execution traces and replay them in a browser-based UI.

## Prototype areas

- **Execution Timeline** — step-by-step visualization of every function call
- **Source Viewer** — syntax-highlighted source code with line-level highlighting via source maps
- **Replay Controls** — step forward/back, breakpoints, variable speed playback
- **Shadow Replay Engine** — re-execute traces against current code, diff outputs
- **Divergence Detection** — highlights behavioral changes between recorded and replayed execution

## Development status

This checkout is not yet a self-contained runnable Vite application: it does
not include an HTML entry point, TypeScript/Vite configuration, a lockfile, or
tests. The package scripts record the intended toolchain, but no CI gate is
claimed until that scaffold exists.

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

**M6 P1 source prototype** — UI components and demo logic only. Production
features are not implemented:
- V8 isolate / WASI sandbox for re-execution
- Real-time trace streaming from running workers
- VSCode and JetBrains IDE integration
- Collaborative replay sessions

## License

[Apache-2.0](LICENSE)
