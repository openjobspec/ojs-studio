import React, { useState, useCallback } from "react";
import { ExecutionTimeline } from "./components/ExecutionTimeline";
import { SourceViewer } from "./components/SourceViewer";
import { ReplayControls } from "./components/ReplayControls";
import type { ReplayState, ReplaySession, Breakpoint } from "./api/types";

// Demo session used when no real data is loaded.
const DEMO_SESSION: ReplaySession = {
  id: "demo-session-001",
  jobId: "job-abc-123",
  jobType: "email.send",
  queue: "default",
  steps: [
    { index: 0, funcName: "validateArgs", args: '["user@example.com"]', result: "true", durationMs: 2, timestamp: new Date().toISOString() },
    { index: 1, funcName: "fetchTemplate", args: '["welcome"]', result: '"{html}"', durationMs: 15, timestamp: new Date().toISOString(), sourceMap: { gitSHA: "abc123def", filePath: "src/email/templates.ts", line: 42 } },
    { index: 2, funcName: "sendEmail", args: '["user@example.com","welcome"]', result: '"sent"', durationMs: 120, timestamp: new Date().toISOString() },
  ],
  startedAt: new Date().toISOString(),
  finishedAt: new Date().toISOString(),
  outcome: "completed",
  recorderVersion: "js/0.1.0",
};

const DEMO_SOURCE = `// src/email/templates.ts
import { readFile } from "fs/promises";

const TEMPLATE_DIR = "./templates";

export async function fetchTemplate(name: string): Promise<string> {
  // ...setup...
  const path = \`\${TEMPLATE_DIR}/\${name}.html\`;
  const content = await readFile(path, "utf-8");
  return content;
}
`;

/** OJS Replay Studio — main application shell. */
const App: React.FC = () => {
  const [state, setState] = useState<ReplayState>({
    session: DEMO_SESSION,
    currentStep: 0,
    paused: true,
    breakpoints: [],
    speed: 1,
  });

  const currentStepData = state.session.steps[state.currentStep];

  const setStep = useCallback((index: number) => {
    setState((s) => ({
      ...s,
      currentStep: Math.max(0, Math.min(index, s.session.steps.length - 1)),
      paused: true,
    }));
  }, []);

  const stepForward = useCallback(() => {
    setState((s) => {
      const next = s.currentStep + 1;
      if (next >= s.session.steps.length) return s;
      const hitBP = s.breakpoints.some(
        (bp: Breakpoint) => bp.stepIndex === next && bp.enabled,
      );
      return { ...s, currentStep: next, paused: hitBP ? true : s.paused };
    });
  }, []);

  const stepBack = useCallback(() => {
    setState((s) => ({
      ...s,
      currentStep: Math.max(0, s.currentStep - 1),
    }));
  }, []);

  const toggleBreakpoint = useCallback((stepIndex: number) => {
    setState((s) => {
      const existing = s.breakpoints.findIndex(
        (bp: Breakpoint) => bp.stepIndex === stepIndex,
      );
      const bps = [...s.breakpoints];
      if (existing >= 0) {
        bps.splice(existing, 1);
      } else {
        bps.push({ stepIndex, enabled: true });
      }
      return { ...s, breakpoints: bps };
    });
  }, []);

  return (
    <div className="ojs-studio">
      <header>
        <h1>OJS Replay Studio</h1>
        <span>
          Job: {state.session.jobType} ({state.session.jobId}) — {state.session.outcome}
        </span>
      </header>

      <main style={{ display: "flex", gap: "1rem" }}>
        <aside style={{ width: "250px" }}>
          <ExecutionTimeline
            steps={state.session.steps}
            currentStep={state.currentStep}
            onStepSelect={setStep}
          />
        </aside>

        <section style={{ flex: 1 }}>
          <SourceViewer
            sourceCode={DEMO_SOURCE}
            sourceMap={currentStepData?.sourceMap}
          />
        </section>
      </main>

      <footer>
        <ReplayControls
          state={state}
          onStepForward={stepForward}
          onStepBack={stepBack}
          onPlay={() => setState((s) => ({ ...s, paused: false }))}
          onPause={() => setState((s) => ({ ...s, paused: true }))}
          onSetSpeed={(speed) => setState((s) => ({ ...s, speed }))}
          onToggleBreakpoint={toggleBreakpoint}
          onGoToStep={setStep}
        />
      </footer>
    </div>
  );
};

export default App;
