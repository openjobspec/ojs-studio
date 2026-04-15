import React, { useCallback, useEffect } from "react";
import type { ReplayState, Breakpoint } from "../api/types";

interface Props {
  state: ReplayState;
  onStepForward: () => void;
  onStepBack: () => void;
  onPlay: () => void;
  onPause: () => void;
  onSetSpeed: (speed: number) => void;
  onToggleBreakpoint: (stepIndex: number) => void;
  onGoToStep: (stepIndex: number) => void;
}

/** Transport-style controls for stepping through a replay session. */
export const ReplayControls: React.FC<Props> = ({
  state,
  onStepForward,
  onStepBack,
  onPlay,
  onPause,
  onSetSpeed,
  onToggleBreakpoint,
  onGoToStep,
}) => {
  const { session, currentStep, paused, breakpoints, speed } = state;
  const totalSteps = session.steps.length;
  const atStart = currentStep <= 0;
  const atEnd = currentStep >= totalSteps - 1;

  const isBreakpoint = (idx: number): boolean =>
    breakpoints.some((bp: Breakpoint) => bp.stepIndex === idx && bp.enabled);

  const handleKeyboard = useCallback(
    (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowLeft":
          if (!atStart) onStepBack();
          break;
        case "ArrowRight":
          if (!atEnd) onStepForward();
          break;
        case " ":
          e.preventDefault();
          if (paused) {
            if (!atEnd) onPlay();
          } else {
            onPause();
          }
          break;
      }
    },
    [atStart, atEnd, paused, onStepBack, onStepForward, onPlay, onPause],
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyboard);
    return () => window.removeEventListener("keydown", handleKeyboard);
  }, [handleKeyboard]);

  return (
    <div className="replay-controls" role="toolbar" aria-label="Replay controls">
      <div className="transport-buttons">
        <button onClick={onStepBack} disabled={atStart} aria-label="Step back">
          ⏮ Step Back
        </button>
        {paused ? (
          <button onClick={onPlay} disabled={atEnd} aria-label="Play">
            ▶ Play
          </button>
        ) : (
          <button onClick={onPause} aria-label="Pause">
            ⏸ Pause
          </button>
        )}
        <button onClick={onStepForward} disabled={atEnd} aria-label="Step forward">
          Step Forward ⏭
        </button>
      </div>

      <div className="step-display">
        <span className="step-counter" aria-live="polite">
          Step {currentStep + 1} / {totalSteps}
        </span>
        <input
          type="range"
          min={0}
          max={totalSteps - 1}
          value={currentStep}
          onChange={(e) => onGoToStep(Number(e.target.value))}
          aria-label="Step slider"
          aria-valuemin={0}
          aria-valuemax={totalSteps - 1}
          aria-valuenow={currentStep}
          aria-valuetext={`Step ${currentStep + 1} of ${totalSteps}`}
        />
      </div>

      <div className="speed-control">
        Speed:
        {[0.25, 0.5, 1, 2, 4].map((s) => (
          <button
            key={s}
            onClick={() => onSetSpeed(s)}
            className={speed === s ? "active" : ""}
            aria-pressed={speed === s}
          >
            {s}×
          </button>
        ))}
      </div>

      <div className="breakpoint-toggle">
        <button
          onClick={() => onToggleBreakpoint(currentStep)}
          aria-label={`Toggle breakpoint at step ${currentStep}`}
        >
          {isBreakpoint(currentStep) ? "🔴 Remove Breakpoint" : "⭕ Set Breakpoint"}
        </button>
      </div>
    </div>
  );
};
