import Link from "next/link";
import ProfileAvatar from "./ProfileAvatar";

export default function ProfileCard() {
  return (
    <aside className="w-100 p-4 ">
      <div className="sticky top-6 bg-slate-900 rounded-xl p-4 border border-slate-800 ">
        <div className="flex items-center gap-4">
          <ProfileAvatar />
          <div>
            <h2 className="text-lg font-bold">Pahasara Ridmaka</h2>
            <p className="text-sm text-slate-300">React | Nextjs | Python developer | Graphics Designer — Undergraduate</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-300">
          Hey, I'm Pahasara – curious, enthusiastic, and a student most of the time. I like to spend the rest of my time writing code, specializing in Python and building things with React, Next.js, and Django.
        </p>
        <div className="mt-4 flex gap-3">
          <Link href="https://github.com/pahasara-ridmaka" className="text-sm text-slate-200 hover:underline">
            GitHub
          </Link>
          <Link href="/resume.pdf" className="text-sm text-slate-200 hover:underline">
            LinkedIn
          </Link>
          <Link href="/resume.pdf" className="text-sm text-slate-200 hover:underline">
            Resume
          </Link>
        </div>
      </div>
    </aside>
  );
}
