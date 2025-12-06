"use client";
import React from "react";
import NavBar from "../../components/NavBar";
import ProfileCard from "../../components/ProfileCard";
import AchievementCard from "../../components/AchievementCard";
import { achievements} from "../data/achievements";



// A small helper to parse some relative time strings (keep consistent with other parsing logic).
function parseRelativeTimeToTimestamp(timeStr?: string, index = 0): string {
  if (!timeStr) {
    return new Date(Date.now() - index * 1000).toISOString();
  }
  const t = timeStr.trim().toLowerCase();
  if (t === "now") {
    return new Date().toISOString();
  }
  const match = t.match(/^(\d+)\s*(s|sec|m|min|h|d|w|y)$/i);
  if (match) {
    const n = parseInt(match[1], 10);
    const unit = match[2][0].toLowerCase();
    let minutes = 0;
    switch (unit) {
      case "s":
        minutes = n / 60;
        break;
      case "m":
        minutes = n;
        break;
      case "h":
        minutes = n * 60;
        break;
      case "d":
        minutes = n * 60 * 24;
        break;
      case "w":
        minutes = n * 60 * 24 * 7;
        break;
      case "y":
        minutes = n * 60 * 24 * 365;
        break;
      default:
        minutes = n;
    }
    return new Date(Date.now() - minutes * 60_000).toISOString();
  }
  const parsed = Date.parse(timeStr);
  if (!Number.isNaN(parsed)) {
    return new Date(parsed).toISOString();
  }
  return new Date(Date.now() - index * 1000).toISOString();
}



export default function AchievementsPage() {
  const achievementsList = achievements
    .map((a, i) => ({ ...a, date: a.date ?? parseRelativeTimeToTimestamp(undefined, i) }))
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

  return (
    <main className="min-h-screen">

        <div className="col-span-12 md:col-span-6 lg:col-span-6 ">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <h2 className="text-xl font-bold">Achievements</h2>
            <p className="text-sm text-slate-400">A collection of milestones, awards, and notable releases.</p>
          </div>

          <section className="mt-4 space-y-4">
            {achievements.map((ach) => (
              <AchievementCard key={ach.id} ach={ach} />
            ))}
          </section>
        </div>

        
    </main>
  );
}
