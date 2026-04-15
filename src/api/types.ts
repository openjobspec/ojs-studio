/**
 * Core types for the OJS Replay Studio.
 */

/** A single step captured during job execution. */
export interface ExecutionStep {
  /** Step index within the trace. */
  index: number;
  /** Function or handler name invoked. */
  funcName: string;
  /** Serialised arguments passed to the function. */
  args: string;
  /** Serialised return value (empty if void / error). */
  result: string;
  /** Wall-clock duration in milliseconds. */
  durationMs: number;
  /** Optional source location for this step. */
  sourceMap?: SourceMap;
  /** ISO-8601 timestamp when the step began. */
  timestamp: string;
  /** Error message, if the step failed. */
  error?: string;
}

/** Maps an execution step back to its source code. */
export interface SourceMap {
  /** Git commit SHA the code was built from. */
  gitSHA: string;
  /** Relative file path (e.g. "src/handlers/email.ts"). */
  filePath: string;
  /** 1-based line number. */
  line: number;
  /** Optional column number. */
  column?: number;
}

/** A complete replay session containing recorded execution data. */
export interface ReplaySession {
  /** Unique session identifier (UUIDv7). */
  id: string;
  /** Job ID this session was recorded against. */
  jobId: string;
  /** Job type name. */
  jobType: string;
  /** Queue the job ran on. */
  queue: string;
  /** Ordered list of execution steps. */
  steps: ExecutionStep[];
  /** ISO-8601 timestamp when recording started. */
  startedAt: string;
  /** ISO-8601 timestamp when recording finished. */
  finishedAt: string;
  /** Final status: completed, failed, cancelled. */
  outcome: "completed" | "failed" | "cancelled";
  /** Recorder SDK version (e.g. "go/0.3.0"). */
  recorderVersion: string;
}

/** Breakpoint set by the user in the replay UI. */
export interface Breakpoint {
  /** Step index to pause at. */
  stepIndex: number;
  /** Optional condition expression. */
  condition?: string;
  /** Whether the breakpoint is active. */
  enabled: boolean;
}

/** Current state of the replay player. */
export interface ReplayState {
  /** Session being replayed. */
  session: ReplaySession;
  /** Index of the currently displayed step. */
  currentStep: number;
  /** Whether replay is paused. */
  paused: boolean;
  /** Active breakpoints. */
  breakpoints: Breakpoint[];
  /** Playback speed multiplier (1 = real-time). */
  speed: number;
}

/** Result of a shadow replay (re-execution with diff). */
export interface ReplayResult {
  /** Session that was replayed. */
  sessionId: string;
  /** Whether the replay matched the original execution. */
  match: boolean;
  /** Per-step divergence details (only for mismatched steps). */
  divergences: Divergence[];
  /** Total replay wall-clock time in ms. */
  replayDurationMs: number;
}

/** Describes a single point of divergence between original and replay. */
export interface Divergence {
  /** Step index where the divergence occurred. */
  stepIndex: number;
  /** What differed: "result", "error", "duration", "side_effect". */
  kind: "result" | "error" | "duration" | "side_effect";
  /** Original value. */
  original: string;
  /** Replayed value. */
  replayed: string;
  /** Human-readable explanation. */
  message: string;
}
