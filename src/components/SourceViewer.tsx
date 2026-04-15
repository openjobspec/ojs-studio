import React, { useRef, useEffect } from "react";
import type { SourceMap } from "../api/types";

interface Props {
  /** Source code content (lines joined by newline). */
  sourceCode: string;
  /** Active source map for the current step. */
  sourceMap?: SourceMap;
}

/** Displays source code with line-level highlighting based on a source map. */
export const SourceViewer: React.FC<Props> = ({ sourceCode, sourceMap }) => {
  const lines = sourceCode.split("\n");
  const highlightedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (highlightedRef.current) {
      highlightedRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [sourceMap?.line]);

  return (
    <div className="source-viewer" role="region" aria-label="Source code viewer">
      <div className="source-header">
        {sourceMap ? (
          <span>
            {sourceMap.filePath} @ {sourceMap.gitSHA.slice(0, 8)} : L
            {sourceMap.line}
            {sourceMap.column !== undefined && `:${sourceMap.column}`}
          </span>
        ) : (
          <span>No source map available</span>
        )}
      </div>
      <pre className="source-code">
        <code>
          {lines.map((line, i) => {
            const lineNum = i + 1;
            const isHighlighted = sourceMap?.line === lineNum;
            return (
              <div
                key={lineNum}
                ref={isHighlighted ? highlightedRef : undefined}
                className={`source-line ${isHighlighted ? "highlighted" : ""}`}
                aria-current={isHighlighted ? "true" : undefined}
              >
                <span className="line-number" aria-hidden="true">{lineNum}</span>
                <span className="line-content">{line}</span>
              </div>
            );
          })}
        </code>
      </pre>
    </div>
  );
};
