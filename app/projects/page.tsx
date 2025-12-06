"use client";

import React, { useMemo, useState, useEffect, useCallback } from "react";
import { projects as projectsData } from "../data/projects";
import ProjectCard, { Project } from "@/components/ProjectCard";

type FilterOption =
	| "all"
	| "web-dev"
	| "mobile-dev"
	| "machine-learning"
	| "python"
	| "software-dev"
	| "contributions";

export default function ProjectsPage() {
	// Use typed Project[] and cast incoming data to Project[]
	// No need for state if projects are static; keep stable & typed via useMemo
	const projects = useMemo(() => (projectsData as Project[]) || [], []);

	const [query, setQuery] = useState("");
	const [filter, setFilter] = useState<FilterOption>("all");

	// replaced global preview with per-card activePreviewId
	const [activePreviewId, setActivePreviewId] = useState<string | null>(null);

	const filterLabelMap: Record<FilterOption, string> = {
		all: "All",
		"web-dev": "Web development",
		"mobile-dev": "Mobile development",
		"machine-learning": "Machine Learning / AI",
		python: "Python",
		"software-dev": "Software development",
		contributions: "Contributions",
	};

	const filteredProjects = useMemo(() => {
		const q = query.trim().toLowerCase();
		let result = projects.filter((p) =>
			(p.name || "").toLowerCase().includes(q) ||
			(p.handle || "").toLowerCase().includes(q) ||
			(p.text || "").toLowerCase().includes(q)
		);

		// apply selected category-like filter
		if (filter !== "all") {
			const collect = (v: any) => {
				if (!v) return "";
				if (Array.isArray(v)) return v.map((x) => String(x).toLowerCase()).join(" ");
				return String(v).toLowerCase();
			};

			const matchesFilter = (p: Project) => {
				// new: include categories array explicitly
				const categoriesText = collect((p as any).categories) || "";
				const tagsText = collect((p as any).tags) || "";
				const categoryText = collect((p as any).category) || "";
				const typeText = collect((p as any).type) || "";
				const combined = `${categoriesText} ${tagsText} ${categoryText} ${typeText} ${(p.text || "").toLowerCase()} ${(p.name || "").toLowerCase()}`;

				// helper to check explicit category array entries
				const hasCategoryMatch = (keywords: string[]) => {
					if (!Array.isArray((p as any).categories)) return false;
					const normalized = ((p as any).categories as any[]).map((c) =>
						String(c || "").toLowerCase()
					);
					return keywords.some((kw) => normalized.some((c) => c.includes(kw)));
				};

				switch (filter) {
					case "web-dev":
						return (
							hasCategoryMatch(["web-dev", "web", "frontend"]) ||
							combined.includes("web") ||
							combined.includes("frontend") ||
							combined.includes("react") ||
							combined.includes("next") ||
							combined.includes("html") ||
							combined.includes("css")
						);
					case "mobile-dev":
						return (
							hasCategoryMatch(["mobile-dev", "mobile"]) ||
							combined.includes("mobile") ||
							combined.includes("android") ||
							combined.includes("ios") ||
							combined.includes("flutter") ||
							combined.includes("react native") ||
							combined.includes("react-native")
						);
					case "machine-learning":
						return (
							hasCategoryMatch(["machine-learning", "ml", "ai"]) ||
							combined.includes("machine") ||
							combined.includes("ml") ||
							combined.includes("machine learning") ||
							combined.includes("ai") ||
							combined.includes("pytorch") ||
							combined.includes("tensorflow")
						);
					case "python":
						return (
							hasCategoryMatch(["python"]) ||
							combined.includes("python") ||
							combined.includes("django") ||
							combined.includes("flask")
						);
					case "software-dev":
						return (
							hasCategoryMatch(["software-dev", "software", "backend"]) ||
							combined.includes("backend") ||
							combined.includes("api") ||
							combined.includes("software") ||
							combined.includes("server") ||
							combined.includes("microservice") ||
							combined.includes("node")
						);
					case "contributions":
						return Boolean(
							(p as any).contributions ||
							(p as any).contribution ||
							(p as any).isContribution ||
							(p as any).is_contribution ||
							hasCategoryMatch(["contribution", "contributions", "contribute"]) ||
							(combined.includes("contribute") || combined.includes("contribution"))
						);
					default:
						return true;
				}
			};

			result = result.filter(matchesFilter);
		}

		return result;
	}, [projects, query, filter]);

	// Escape key closes active preview — useCallback ensures stable reference
	const closePreview = useCallback(() => {
		setActivePreviewId(null);
	}, []);

	useEffect(() => {
		function onKey(e: KeyboardEvent) {
			if (e.key === "Escape") {
				closePreview();
			}
		}
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, [closePreview]);

	const openPreview = useCallback((id?: string) => {
		if (!id) return;
		setActivePreviewId((prev) => (prev === id ? null : id));
	}, []);

	return (
		<main className="min-h-screen">
			
					<div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
						<h2 className="text-xl font-bold">Projects</h2>
						<p className="text-sm text-slate-400">What I'm working on.</p>
					</div>

					{/* Search / Filter */}
					<div className="mt-4">
						<div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
							<div className="flex flex-col sm:flex-row gap-3 sm:items-center">
								<input
									type="text"
									placeholder="Search projects by name, owner or description..."
									className="flex-1 w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
									value={query}
									onChange={(e) => setQuery(e.target.value)}
									aria-label="Search projects"
								/>
								<select
									value={filter}
									onChange={(e) => setFilter(e.target.value as FilterOption)}
									className="bg-slate-800 border border-slate-700 text-slate-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
									aria-label="Filter projects by category"
								>
									<option value="all">{filterLabelMap.all}</option>
									<option value="web-dev">{filterLabelMap["web-dev"]}</option>
									<option value="mobile-dev">{filterLabelMap["mobile-dev"]}</option>
									<option value="machine-learning">{filterLabelMap["machine-learning"]}</option>
									<option value="python">{filterLabelMap["python"]}</option>
									<option value="software-dev">{filterLabelMap["software-dev"]}</option>
									<option value="contributions">{filterLabelMap.contributions}</option>
								</select>
							</div>
							<p className="mt-2 text-xs text-slate-400">
								{filteredProjects.length} project{filteredProjects.length !== 1 ? "s" : ""} — {filterLabelMap[filter]}
							</p>
						</div>

						<section className="mt-4">
							{filteredProjects.map((project) => {
								const isActive = activePreviewId === project.id;
								return (
									<ProjectCard
										key={project.id}
										project={project}
										isActive={isActive}
										onTogglePreview={openPreview}
										onClosePreview={closePreview}
									/>
								);
							})}
							{filteredProjects.length === 0 && (
								<div className="text-center text-slate-400 py-6">No projects found.</div>
							)}
						</section>
					</div>
	
		</main>
	);
}