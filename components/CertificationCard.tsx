import React from "react";
import type { Certification } from "../app/data/certifications";

type Props = {
  cert: Certification;
};

export default function CertificationCard({ cert }: Props) {
  return (
    <article className="border border-slate-800 rounded-xl p-4 mb-3 bg-slate-900">
      <div className="flex justify-between items-start gap-4">
        <div>
          <h3 className="text-lg font-semibold">{cert.title}</h3>
          <p className="text-sm text-slate-400">{cert.issuer}</p>
          <p className="text-sm text-slate-500 mt-1">{cert.date}</p>
          {/* {cert.description && <p className="mt-2 text-sm text-slate-400">{cert.description}</p>} */}
        </div>
        {cert.badge && (
          <img src={cert.badge} alt={`${cert.title} badge`} className="w-16 h-16 object-contain rounded" />
        )}
      </div>
      {cert.url && (
        <p className="mt-3">
          <a
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-400 hover:underline"
          >
            View certification
          </a>
        </p>
      )}
    </article>
  );
}
