import React, { useState } from "react";
import type { ExecutionStep } from "../api/types";

interface Props {
  steps: ExecutionStep[];
  currentStep: number;
  onStepSelect: (index: number) => void;
}

/** Renders a vertical timeline of execution steps with status indicators and expandable details. */
export const ExecutionTimeline: React.FC<Props> = ({
  steps,
  currentStep,
  onStepSelect,
}) => {
  const [expandedSteps, setExpandedSteps] = useState<Set<number>>(new Set());

  const toggleExpand = (index: number, e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation();
    setExpandedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <div className="execution-timeline" role="list" aria-label="Execution timeline">
      <h3>Execution Timeline</h3>
      {steps.map((step) => {
        const isExpanded = expandedSteps.has(step.index);
        const status = step.error ? "error" : "success";

        return (
          <div
            key={step.index}
            className={`timeline-step ${step.index === currentStep ? "active" : ""} ${status}`}
            role="listitem"
            onClick={() => onStepSelect(step.index)}
            onKeyDown={(e) => e.key === "Enter" && onStepSelect(step.index)}
            tabIndex={0}
            aria-current={step.index === currentStep ? "step" : undefined}
          >
            <div className="step-header">
              <span className="step-index">#{step.index}</span>
              <span className="step-name">{step.funcName}</span>
              <span className="step-duration">{step.durationMs}ms</span>
              <span className={`step-status step-status--${status}`}>
                {status === "error" ? "✗" : "✓"}
              </span>
              {step.error && <span className="step-error" title={step.error}>⚠</span>}
              <button
                className="step-expand-toggle"
                onClick={(e) => toggleExpand(step.index, e)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") toggleExpand(step.index, e);
                }}
                aria-expanded={isExpanded}
                aria-label={`${isExpanded ? "Collapse" : "Expand"} step ${step.index} details`}
              >
                {isExpanded ? "▼" : "▶"}
              </button>
            </div>
            {isExpanded && (
              <div className="step-details" aria-label={`Details for step ${step.index}`}>
                <div className="step-detail-section">
                  <strong>Arguments:</strong>
                  <pre className="step-detail-code">{step.args || "(none)"}</pre>
                </div>
                <div className="step-detail-section">
                  <strong>Result:</strong>
                  <pre className="step-detail-code">{step.result || "(none)"}</pre>
                </div>
                {step.error && (
                  <div className="step-detail-section step-detail-error">
                    <strong>Error:</strong>
                    <pre className="step-detail-code">{step.error}</pre>
                  </div>
                )}
                {step.timestamp && (
                  <div className="step-detail-section">
                    <strong>Timestamp:</strong> {step.timestamp}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
