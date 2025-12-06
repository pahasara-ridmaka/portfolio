import React from "react";

type Achievement = {
  id: string;
  title: string;
  date: string; // ISO
  description?: string;
  link?: string;
  tags?: string[];
};

export default function AchievementCard({ ach }: { ach: Achievement }) {
  return (
    <article className="bg-slate-900 border border-slate-800 rounded-xl p-4">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold">{ach.title}</h3>
          <p className="text-sm text-slate-400">{new Date(ach.date).toLocaleDateString()}</p>
        </div>
        {ach.link ? (
          <a
            className="text-xs text-sky-500 hover:underline ml-4"
            href={ach.link}
            target="_blank"
            rel="noreferrer"
          >
            View
          </a>
        ) : null}
      </div>
      {ach.description ? (
        <p className="mt-3 text-sm text-slate-300">{ach.description}</p>
      ) : null}
      {ach.tags?.length ? (
        <div className="mt-3 flex gap-2">
          {ach.tags.map((t) => (
            <span key={t} className="text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded">
              {t}
            </span>
          ))}
        </div>
      ) : null}
    </article>
  );
}
