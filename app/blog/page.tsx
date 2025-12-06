'use client';
import React, { useEffect, useMemo, useState } from "react";
// Remove the local blogPosts import and BlogCard (we'll render Medium posts directly)
// import { blogPosts } from "../data/blogPosts";
// import BlogCard from "../../components/BlogCard";
import NavBar from "../../components/NavBar";
import ProfileCard from "../../components/ProfileCard";

type MediumPost = {
  id: string;
  title: string;
  summary: string;
  contentHtml: string;
  createdAt: string;
  tags: string[];
  link: string;
};

export default function BlogIndexPage() {
  // NOTE: change this to your Medium username (or publication)
  const MEDIUM_USERNAME = "pridmaka";
  const MEDIUM_FEED_URL = `https://medium.com/feed/@${MEDIUM_USERNAME}`;
  // Alternatively, use a publication like: `https://medium.com/feed/<publication>`

  const [rawPosts, setRawPosts] = useState<MediumPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Track expanded post
  const [expandedPostId, setExpandedPostId] = useState<string | null>(null);

  // Fetch and parse Medium RSS on mount.
  useEffect(() => {
    let mounted = true;
    async function fetchFeed() {
      setLoading(true);
      setFetchError(null);
      try {
        // Use a public CORS proxy for client-side fetch; remove proxy if your server can fetch
        const proxy = "https://api.allorigins.win/raw?url=";
        const feedUrl = proxy + encodeURIComponent(MEDIUM_FEED_URL);
        const res = await fetch(feedUrl);
        if (!res.ok) throw new Error(`Failed to fetch feed: ${res.status}`);
        const xmlText = await res.text();
        // Parse XML
        const parser = new DOMParser();
        const xml = parser.parseFromString(xmlText, "text/xml");
        const items = Array.from(xml.querySelectorAll("item"));

        const parsed = items.map((item) => {
          const guid = item.querySelector("guid")?.textContent ?? item.querySelector("link")?.textContent ?? Math.random().toString(36);
          const title = item.querySelector("title")?.textContent ?? "";
          const link = item.querySelector("link")?.textContent ?? "";
          const pubDateRaw = item.querySelector("pubDate")?.textContent ?? "";
          const createdAt = pubDateRaw ? new Date(pubDateRaw).toISOString() : new Date().toISOString();
          // description may contain snippet HTML; content:encoded often contains full content.
          const summary = item.querySelector("description")?.textContent ?? "";
          // content:encoded may be in 'content:encoded' tag or 'encoded'
          const contentNode = item.getElementsByTagName("content:encoded")[0] ?? item.getElementsByTagName("encoded")[0];
          const contentHtml = contentNode?.textContent ?? "";
          const categories = Array.from(item.querySelectorAll("category")).map((c) => (c.textContent || "").trim()).filter(Boolean);

          return {
            id: guid,
            title,
            summary,
            contentHtml,
            createdAt,
            tags: categories,
            link,
          } as MediumPost;
        });

        if (mounted) {
          setRawPosts(parsed);
        }
      } catch (err: any) {
        console.error(err);
        if (mounted) {
          setFetchError(err?.message ?? String(err));
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }
    fetchFeed();
    return () => {
      mounted = false;
    };
  }, [MEDIUM_FEED_URL]);

  const sortedPosts = useMemo(
    () => [...rawPosts].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)),
    [rawPosts]
  );

  const allTags = useMemo(
    () => Array.from(new Set(rawPosts.flatMap((p) => p.tags || []))).sort(),
    [rawPosts]
  );

  const posts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return sortedPosts.filter((post) => {
      const matchesTag = selectedTag ? (post.tags || []).includes(selectedTag) : true;
      const haystack = [
        post.title || "",
        post.summary || "",
        (post.tags || []).join(" "),
        (post.contentHtml || ""),
      ]
        .join(" ")
        .toLowerCase();
      const matchesQuery = q === "" || haystack.includes(q);
      return matchesTag && matchesQuery;
    });
  }, [sortedPosts, searchQuery, selectedTag]);

  return (
    <main className="min-h-screen">
      {/* Optional: show top nav or profile — leaving as-is */}
      {/* ...existing code... */}

      <div className="col-span-12 md:col-span-6 lg:col-span-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mb-4">
          <h2 className="text-xl font-bold">Blog / Medium</h2>
          <p className="text-sm text-slate-400">Showing posts pulled from Medium. Expand to view content or click through to Medium.</p>
        </div>

        {/* Filter section */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mb-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <input
                type="text"
                className="flex-1 rounded-md bg-slate-800 border border-slate-700 px-3 py-2 text-sm placeholder-slate-500 focus:outline-none"
                placeholder="Search posts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                className="text-sm text-slate-300 px-3 py-2 rounded-md bg-slate-700 hover:bg-slate-600"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedTag(null);
                }}
              >
                Clear
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                className={`text-sm px-3 py-1 rounded-full ${
                  selectedTag === null ? "bg-slate-600 text-white" : "bg-slate-800 text-slate-300"
                }`}
                onClick={() => setSelectedTag(null)}
              >
                All
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                  className={`text-sm px-3 py-1 rounded-full ${
                    selectedTag === tag ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
            <div className="text-xs text-slate-400">Showing {posts.length} post{posts.length !== 1 ? "s" : ""}</div>
            {loading && <div className="text-xs text-slate-400">Loading Medium feed...</div>}
            {fetchError && <div className="text-xs text-red-400">Error loading feed: {fetchError}</div>}
          </div>
        </div>

        <section className="flex flex-col gap-4">
          {posts.map((post) => (
            <article key={post.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-semibold hover:underline"
                  >
                    {post.title}
                  </a>
                  <div className="text-xs text-slate-400">{new Date(post.createdAt).toLocaleDateString()}</div>
                </div>
              </div>

              <div className="mt-2 text-sm text-slate-300">
                {/* Render summary safely: description often contains HTML */
                post.summary ? (
                  <div dangerouslySetInnerHTML={{ __html: post.summary }} />
                ) : (
                  <div className="text-slate-400">No summary available</div>
                )}
              </div>

              {/* New tags row placed directly above the action buttons, with wrap for mobile */}
              {(post.tags || []).length > 0 && (
                <div className="mt-3">
                  <div
                    aria-hidden="true"
                    className="flex flex-wrap gap-2"
                    // keep each tag compact for mobile
                  >
                    {(post.tags || []).map((t) => (
                      <span
                        key={t}
                        className="text-[10px] bg-slate-800 text-slate-200 px-2 py-1 rounded whitespace-nowrap"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-3 flex items-center gap-2">
                <button
                  onClick={() => setExpandedPostId(expandedPostId === post.id ? null : post.id)}
                  className="text-sm bg-slate-800 px-3 py-1 rounded hover:bg-slate-700"
                  aria-expanded={expandedPostId === post.id}
                >
                  {expandedPostId === post.id ? "Collapse" : "Expand"} Full Content
                </button>
                <a
                  className="text-sm text-sky-400 hover:underline"
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read on Medium
                </a>
              </div>

              {expandedPostId === post.id && (
                <div className="mt-4 max-w-none overflow-auto px-6 py-4">
                  <div
                    className="medium-article prose prose-invert prose-lg leading-relaxed text-base"
                    dangerouslySetInnerHTML={{ __html: post.contentHtml || "" }}
                  />
                </div>
              )}
            </article>
          ))}
        </section>
      </div>

      {/* ...existing code... */}

      <style jsx>{`
        /* Scoped readability improvements for Medium HTML content */
        :global(.medium-article) {
          --prose-body: #d1d5db; /* slate-300 */
        }
        /* Paragraph spacing/line height */
        :global(.medium-article p) {
          margin: 0 0 1.12rem 0;
          line-height: 1.8;
          font-size: 1rem;
        }
        /* Headings spacing */
        :global(.medium-article h1),
        :global(.medium-article h2),
        :global(.medium-article h3),
        :global(.medium-article h4),
        :global(.medium-article h5),
        :global(.medium-article h6) {
          margin-top: 1.25rem;
          margin-bottom: 0.6rem;
          line-height: 1.3;
        }
        /* Make images responsive and centered */
        :global(.medium-article img) {
          display: block;
          max-width: 100%;
          height: auto;
          margin: 1rem auto;
          border-radius: 0.5rem;
        }
        /* Code / pre formatting */
        :global(.medium-article pre) {
          background: rgba(15, 23, 42, 0.7); /* slate-900-ish */
          padding: 1rem;
          border-radius: 0.5rem;
          overflow: auto;
          margin: 1rem 0;
          font-size: 0.875rem;
        }
        :global(.medium-article code) {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, "Roboto Mono", "Courier New", monospace;
          font-size: 0.9rem;
          background: rgba(255,255,255,0.03);
          padding: 0.15rem 0.35rem;
          border-radius: 4px;
        }
        /* Blockquotes */
        :global(.medium-article blockquote) {
          border-left: 3px solid rgba(148,163,184,0.3); /* slate-ish */
          margin: 1rem 0;
          padding: 0.5rem 1rem;
          color: #9CA3AF; /* slate-400 */
        }
        /* Lists spacing */
        :global(.medium-article ul),
        :global(.medium-article ol) {
          padding-left: 1.2rem;
          margin: 0 0 1rem 0;
        }
      `}</style>
    </main>
  );
}


