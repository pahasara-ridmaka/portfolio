"use client";
import React, { useState } from "react";
import TweetCard from "../components/TweetCard";
import ProfileCard from "../components/ProfileCard"; // added import
import { posts as postsData } from "./data/posts";

// Add Post type with optional preview fields and createdAt timestamp
type Post = {
	id: string;
	name: string;
	handle: string;
	text: string;
	time: string;
	url?: string;
	previewImage?: string;
	createdAt?: string;
	linkedWord?: string;
	linkedUrl?: string;
};

// Helper: parse common relative time strings into an ISO timestamp
function parseRelativeTimeToTimestamp(timeStr?: string, index = 0): string {
	if (!timeStr) {
		return new Date(Date.now() - index * 1000).toISOString();
	}
	const t = timeStr.trim().toLowerCase();
	if (t === "now") {
		return new Date().toISOString();
	}

	// match things like "5m", "2h", "3d", "1w", "1y", or "15s"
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

	// try absolute parse (e.g., ISO date or "Mar 10")
	const parsed = Date.parse(timeStr);
	if (!Number.isNaN(parsed)) {
		return new Date(parsed).toISOString();
	}

	// fallback: use index-based offset to retain original ordering but provide a timestamp
	return new Date(Date.now() - index * 1000).toISOString();
}

const getTimestamp = (p: Post) => (p.createdAt ? Date.parse(p.createdAt) : 0);

// Map postsData to ensure each post gets a createdAt (if missing),
// then sort by createdAt descending (latest first)
const initialPosts = (postsData as Post[])
	.map((post, i) => ({
		...post,
		createdAt: post.createdAt ?? parseRelativeTimeToTimestamp(post.time, i),
	}))
	.sort((a, b) => getTimestamp(b) - getTimestamp(a));



export default function Page() {
	const [posts, setPosts] = useState<Post[]>(initialPosts);

	// Keep page-specific logic only (posts state is fine)
	return (
		<>
			<div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
				<h2 className="text-xl font-bold">Home</h2>
				<p className="text-sm text-slate-400">My latest thoughts, code, and projects.</p>
			</div>

			{/* Compose & Tweet section */}
			<div className="mt-4">
				{/* Mobile-only ProfileCard above posts */}
				<div className="mb-4 md:hidden flex  justify-center bg-slate-900 rounded-xl">
					<ProfileCard />
				</div>

				{/* Tweet list */}
				<section className="mt-4 bg-slate-900 border border-slate-800 rounded-xl p-4">
					{posts.map((post) => (
						<TweetCard
							key={post.id}
							name={post.name}
							handle={post.handle}
							text={post.text}
							time={post.time}
							linkedWord={post.linkedWord}
							linkedUrl={post.linkedUrl}
						/>
					))}
				</section>
			</div>
		</>
	);
}
