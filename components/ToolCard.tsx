import React, { useEffect, useState } from "react";
import type { Tool } from "../app/data/tools";

// Add optional compact prop to ToolCard so Home can request a minimal card
export default function ToolCard({ tool, compact = false }: { tool: Tool; compact?: boolean }) {
  // Track whether the screenshot failed to load
  const [imgError, setImgError] = useState(false);

  // Reset error whenever screenshot changes
  useEffect(() => {
    setImgError(false);
  }, [tool.screenshot]);

  // Use horizontal compact layout when compact is true, otherwise use vertical
  return (
    <a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`block h-full ${compact ? "p-3" : "p-4"} hover:bg-slate-700 transition-colors`}
    >
      <div className={compact ? "flex items-center gap-3" : "flex h-full flex-col gap-3"}>
        {tool.screenshot && !imgError ? (
          <img
            src={tool.screenshot}
            alt={`${tool.title} screenshot`}
            className={`h-10 w-10 rounded-md object-cover ${compact ? "" : ""}`}
            onError={() => setImgError(true)}
          />
        ) : (
          // Default icon shown for missing or invalid screenshots
          <div className={`h-10 w-10 rounded-md bg-slate-700 flex items-center justify-center ${compact ? "" : ""}`}>
            {/* wrench/tool icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-slate-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14.7 6.3c-.4-.4-1-.4-1.4 0L11 8.7 9.3 7 8.1 8.2l1.6 1.6-4.8 4.8a3.5 3.5 0 1 0 4.9 4.9l4.8-4.8 1.6 1.6 1.2-1.2-1.7-1.7 2.4-2.4c.4-.4.4-1 0-1.4L16.3 7.7c-.4-.4-1-.4-1.6-.4z" />
            </svg>
          </div>
        )}

        <div className={`flex-1 min-w-0 ${compact ? "flex items-center justify-between gap-3" : ""}`}>
          <div className={`${compact ? "text-sm font-semibold text-slate-200 truncate" : "text-md font-semibold"}`}>
            {tool.title}
          </div>

          {/* Only show the description when not compact */}
          {!compact && (
            <p className="mt-1 text-sm text-slate-400 line-clamp-3">
              {tool.description}
            </p>
          )}

          {/* Keep the hostname visible in both layouts but subtly styled */}
          <div className={`${compact ? "text-xs text-slate-400 ml-auto truncate" : "mt-auto"}`}>
            <span className="text-xs text-slate-300 hover:underline">{new URL(tool.url).hostname}</span>
          </div>
        </div>
      </div>
    </a>
  );
}
