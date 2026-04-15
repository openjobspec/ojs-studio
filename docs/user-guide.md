# OJS Replay Studio — User Guide

## Overview

The OJS Replay Studio is a visual tool for inspecting, debugging, and replaying
recorded job executions. It captures execution traces via SDK recorders and
provides a step-through debugger experience in the browser.

## Getting Started

### 1. Install a Recorder

Add a recorder to your job handler:

**Go:**
```go
import "github.com/openjobspec/ojs-go-sdk/recorder"

rec := recorder.New()
rec.RecordCall("handler", args, result, elapsed)
```

**JavaScript:**
```ts
import { Recorder } from "@openjobspec/sdk/recorder";

const rec = new Recorder();
rec.recordCall("handler", args, result, elapsed);
```

**Python:**
```python
from openjobspec.recorder import Recorder

rec = Recorder()
rec.record_call("handler", args, result, elapsed)
```

### 2. Start the Studio

```bash
cd ojs-studio
npm install
npm run dev
```

### 3. Load a Trace

Import a recorded trace JSON file into the Studio UI.

## Features

### Execution Timeline
The left sidebar shows every function call in execution order. Click any step
to jump to it. Error steps are highlighted in red.

### Source Viewer
When source maps are attached to trace entries, the Studio shows the relevant
source file with the active line highlighted.

### Replay Controls
- **Step Forward / Back** — Move one step at a time
- **Play / Pause** — Automatic playback at configurable speed
- **Breakpoints** — Set breakpoints on specific steps; playback pauses at them
- **Speed** — 0.25×, 0.5×, 1×, 2×, 4× playback speed
- **Step Slider** — Jump to any step directly

### Shadow Replay
The replay engine re-executes traces against current code and highlights
divergences — results that differ from the original execution.

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `→` / `l` | Step forward |
| `←` / `h` | Step back |
| `Space` | Play / Pause |
| `b` | Toggle breakpoint |

## IDE Integration

- **VS Code**: Install the OJS extension and use `Cmd+Shift+P` → "OJS: Open Replay Studio"
- **JetBrains**: Tools → "OJS: Open Replay Studio"
