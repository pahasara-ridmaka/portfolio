import Link from "next/link";
import React from "react";
import ProfileAvatar from "./ProfileAvatar";

export default function TweetCard({
  name,
  handle,
  avatar,
  text,
  time,
  linkedWord,
  linkedUrl,
}: {
  name: string;
  handle: string;
  avatar?: string;
  text: string;
  time: string;
  linkedWord?: string;
  linkedUrl?: string;
}) {
  return (
    <article className="border-b border-slate-800 py-4">
      <div className="flex gap-3">
        <div className="h-12 w-12 rounded-full bg-slate-700 flex items-center justify-center text-lg font-semibold"><ProfileAvatar /></div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-semibold">{name}</span>
            <span className="text-sm text-slate-400">@{handle} · {time}</span>
          </div>
            <p className="mt-2 text-slate-100">
            {text.split(" ").map((word, index, arr) => (
              <React.Fragment key={index}>
                {word === linkedWord && linkedUrl ? (
                  <Link href={linkedUrl}>
                    <span className="text-red-700 hover:underline cursor-pointer">#{word}</span>
                  </Link>
                ) : (
                  word
                )}
                {index < arr.length - 1 && " "}
              </React.Fragment>
            ))}
           </p>

          <div className="mt-3 flex items-center gap-6 text-sm text-slate-400">
            <button className="hover:text-slate-100">💬</button>
            <button className="hover:text-slate-100">🔁</button>
            <button className="hover:text-slate-100">❤️</button>
            <button className="hover:text-slate-100">🔖</button>
          </div>
        </div>
      </div>
    </article>
  );
}
