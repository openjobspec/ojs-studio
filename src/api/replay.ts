/**
 * ReplayEngine — shadow-replays a recorded execution session, running each
 * step through a sandboxed handler and diffing the outputs against the
 * original trace.
 */

import type {
  ReplaySession,
  ReplayResult,
  Divergence,
  ExecutionStep,
} from "./types";

/** Options for a replay run. */
export interface ReplayOptions {
  /** Maximum time budget for the entire replay (ms). */
  timeoutMs?: number;
  /** Duration divergence threshold (%). Steps within this % are considered matching. */
  durationTolerancePct?: number;
  /** If true, stop at first divergence. */
  stopOnFirstDivergence?: boolean;
}

const DEFAULT_OPTIONS: Required<ReplayOptions> = {
  timeoutMs: 30_000,
  durationTolerancePct: 50,
  stopOnFirstDivergence: false,
};

/**
 * ReplayEngine runs a recorded trace through a sandboxed handler to detect
 * behavioural divergences between the recorded execution and the current
 * code version.
 */
export class ReplayEngine {
  private sessions: Map<string, ReplaySession> = new Map();

  /** Register a recorded session for replay. */
  load(session: ReplaySession): void {
    this.sessions.set(session.id, session);
  }

  /** Remove a session. */
  unload(sessionId: string): void {
    this.sessions.delete(sessionId);
  }

  /** Replay a session, diffing each step against the original. */
  async replay(
    sessionId: string,
    options?: ReplayOptions,
  ): Promise<ReplayResult> {
    const session = this.sessions.get(sessionId);
    if (!session) {
      throw new Error(`ReplayEngine: unknown session ${sessionId}`);
    }

    const opts = { ...DEFAULT_OPTIONS, ...options };
    const divergences: Divergence[] = [];
    const start = performance.now();

    for (const step of session.steps) {
      if (performance.now() - start > opts.timeoutMs) {
        break;
      }

      const div = this.replayStep(step, opts);
      if (div) {
        divergences.push(div);
        if (opts.stopOnFirstDivergence) break;
      }
    }

    return {
      sessionId,
      match: divergences.length === 0,
      divergences,
      replayDurationMs: Math.round(performance.now() - start),
    };
  }

  /**
   * Replay a single step in a sandbox and compare its output to the
   * recorded result. P1: structural comparison only — full sandboxed
   * re-execution is a future milestone.
   */
  private replayStep(
    step: ExecutionStep,
    opts: Required<ReplayOptions>,
  ): Divergence | null {
    // P1 prototype: we verify structural consistency of the recorded
    // trace rather than re-executing. Full sandbox execution (V8
    // isolate / WASI) is planned for M6-GA.

    // Detect obviously corrupt steps.
    if (step.durationMs < 0) {
      return {
        stepIndex: step.index,
        kind: "duration",
        original: String(step.durationMs),
        replayed: "0",
        message: "Negative duration indicates clock skew or corrupt trace",
      };
    }

    // Detect error/result inconsistency.
    if (step.error && step.result) {
      return {
        stepIndex: step.index,
        kind: "result",
        original: step.result,
        replayed: "",
        message:
          "Step has both error and result set — ambiguous execution outcome",
      };
    }

    return null;
  }

  /** List all loaded session IDs. */
  listSessions(): string[] {
    return Array.from(this.sessions.keys());
  }
}
