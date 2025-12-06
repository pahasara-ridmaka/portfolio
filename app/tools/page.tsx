"use client";
import React, { useState } from "react";
import NavBar from "../../components/NavBar";
import ProfileCard from "../../components/ProfileCard";
import ToolCard from "../../components/ToolCard";
import { tools } from "../data/tools";

export default function ToolsPage() {
  // add view toggle state
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <main className="min-h-screen">

        {/* Main content */}
        <div className="col-span-12 md:col-span-6 lg:col-span-6">
          {/* header + view toggle */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold">My Toolkit</h1>
              <p className="text-sm text-slate-400">
                A collection of live hosted tools I've built and maintain. Click to open each tool.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                aria-pressed={viewMode === "grid"}
                onClick={() => setViewMode("grid")}
                className={[
                  "rounded-md px-3 py-1 text-sm",
                  viewMode === "grid"
                    ? "bg-slate-700 text-white border border-slate-600"
                    : "bg-transparent text-slate-300 hover:bg-slate-800",
                ].join(" ")}
              >
                Grid
              </button>

              <button
                aria-pressed={viewMode === "list"}
                onClick={() => setViewMode("list")}
                className={[
                  "rounded-md px-3 py-1 text-sm",
                  viewMode === "list"
                    ? "bg-slate-700 text-white border border-slate-600"
                    : "bg-transparent text-slate-300 hover:bg-slate-800",
                ].join(" ")}
              >
                List
              </button>
            </div>
          </div>

          {/* Tools list / grid */}
          {viewMode === "grid" ? (
            // Grid layout: responsive cards
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {tools
                .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
                .map((tool) => (
                  <div
                    key={tool.id}
                    className="overflow-hidden rounded-xl bg-slate-900 border border-slate-800 p-4"
                  >
                    {/* ToolCard is used as the card content */}
                    <ToolCard tool={tool} />
                  </div>
                ))}
            </div>
          ) : (
            // Compact list layout: rows with small visuals
            <div className="mt-6 space-y-4">
              {tools
                .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
                .map((tool) => (
                  <div
                    key={tool.id}
                    className="overflow-hidden rounded-xl bg-slate-900 border border-slate-800 p-4 flex items-center gap-4"
                  >
                    <div className="shrink-0 w-12 h-12 rounded-md bg-slate-800 flex items-center justify-center text-slate-300">
                      {/* small visual / icon spot if needed */}
                    </div>

                    <div className="flex-1">
                      <ToolCard tool={tool} />
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>

    </main>
  );
}
