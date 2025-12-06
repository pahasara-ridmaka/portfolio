import React from "react";
import Link from "next/link";
import { educations } from "../data/educations";

export default function Page() {
	return (
		<>
			<header className="bg-slate-900 border border-slate-800 rounded-xl p-4 mb-4">
				<div className="flex items-center justify-between">
					<div>
						<h1 className="text-xl font-bold">Education</h1>
						<p className="text-sm text-slate-400">My academic background and certifications.</p>
					</div>
				</div>
			</header>

			<section className="space-y-4">
				{educations.map((edu) => (
					<div key={edu.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
						<div className="flex items-start">
							<div className="flex-1">
								<div className="flex justify-between items-center">
									<div>
										<h2 className="font-bold text-lg">{edu.school}</h2>
										<div className="text-sm text-slate-400">
											{edu.degree} {edu.field ? `• ${edu.field}` : ""}
											{edu.location ? ` • ${edu.location}` : ""}
										</div>
									</div>
									<div className="text-sm text-slate-400">
										{edu.startDate ?? ""} {edu.endDate ? `— ${edu.endDate}` : ""}
									</div>
								</div>

								{edu.description ? (
									<p className="mt-2 text-sm text-slate-300">{edu.description}</p>
								) : null}

								{edu.url ? (
									<div className="mt-3">
										<Link href={edu.url} className="text-sm text-slate-300 hover:underline" target="_blank" rel="noopener noreferrer">
											Visit {edu.school}
										</Link>
									</div>
								) : null}
							</div>
						</div>
					</div>
				))}
			</section>
		</>
	);
}
