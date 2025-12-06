import React from "react";

export type Project = {
  id: string;
  name: string;
  handle: string;
  text: string;
  time: string;
  // Replaced single `url` with explicit fields; keep url optional for backwards compatibility
  repoUrl?: string;
  livePreviewUrl?: string;
  url?: string;
  previewImage?: string;
};

interface Props {
  project: Project;
  isActive: boolean; // kept for compatibility but not used here
  onTogglePreview: (id?: string) => void; // kept for compatibility but not used here
  onClosePreview: () => void; // kept for compatibility but not used here
}

const KNOWN_BLOCKED_HOSTS = new Set([
  "dribbble.com",
  "behance.net",
  "instagram.com",
  "pinterest.com",
  "facebook.com",
  "twitter.com",
]);

// Helper: normalize a URL string and ensure it includes protocol
function normalizeUrl(url?: string | null): string | undefined {
  if (!url) return undefined;
  const s = String(url).trim();
  if (s === "") return undefined;
  if (!/^https?:\/\//i.test(s)) return `https://${s}`;
  return s;
}

// Helper: extract canonical host for blocked checks
function getHost(normalizedUrl?: string | null) {
  if (!normalizedUrl) return null;
  try {
    return new URL(normalizedUrl).host.replace(/^www\./i, "");
  } catch {
    return null;
  }
}

// Hook to manage iframe loading and blocked state. Encapsulates event listeners and timeout logic.
function useIframeStatus(normalizedUrl?: string, knownBlockedHosts?: Set<string> | null) {
  const iframeRef = React.useRef<HTMLIFrameElement | null>(null);
  const [loading, setLoading] = React.useState<boolean>(Boolean(normalizedUrl));
  const [blocked, setBlocked] = React.useState<boolean>(false);
  const timeoutRef = React.useRef<number | null>(null);

  const host = React.useMemo(() => getHost(normalizedUrl), [normalizedUrl]);
  const isKnownBlocked = Boolean(host && knownBlockedHosts?.has(host));

  React.useEffect(() => {
    // Reset each time the URL or blocked set changes
    setLoading(Boolean(normalizedUrl));
    setBlocked(false);

    if (!normalizedUrl) return;
    if (isKnownBlocked) {
      setBlocked(true);
      setLoading(false);
      return;
    }

    let loaded = false;
    const iframe = iframeRef.current;

    const onLoad = () => {
      loaded = true;
      setLoading(false);

      try {
        // If contentWindow.location.href exists and starts with about: => iframe likely blocked or navigated away
        const href = iframe?.contentWindow?.location?.href;
        const doc = iframe?.contentDocument;
        if (doc && typeof href === "string" && href.startsWith("about:")) {
          setBlocked(true);
        } else {
          setBlocked(false);
        }
      } catch {
        // Cross-origin errors usually mean the iframe loaded and content is cross-origin (OK)
        setBlocked(false);
      }

      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };

    const onError = () => {
      loaded = true;
      setLoading(false);
      setBlocked(true);
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };

    iframe?.addEventListener("load", onLoad);
    iframe?.addEventListener("error", onError);

    timeoutRef.current = window.setTimeout(() => {
      if (!loaded) {
        setLoading(false);
        setBlocked(true);
      }
    }, 10000);

    return () => {
      iframe?.removeEventListener("load", onLoad);
      iframe?.removeEventListener("error", onError);
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [normalizedUrl, isKnownBlocked]);

  return { iframeRef, loading, blocked, isKnownBlocked };
}

const ProjectCard: React.FC<Props> = ({ project, onTogglePreview, onClosePreview }) => {
  // Derived urls (backwards-compatible with "url")
  const liveUrlCandidate = project.livePreviewUrl ?? project.url;
  const repoUrl = project.repoUrl ?? project.url ?? `https://github.com/${project.handle}`;

  // Normalize and determine whether we should attempt to show a live preview
  const normalizedLiveUrl = React.useMemo(() => normalizeUrl(liveUrlCandidate), [liveUrlCandidate]);
  const hasLive = Boolean(normalizedLiveUrl);

  // Encapsulated iframe state
  const { iframeRef, loading: previewLoading, blocked: previewBlocked, isKnownBlocked } = useIframeStatus(
    normalizedLiveUrl,
    KNOWN_BLOCKED_HOSTS
  );

  // Preview interaction state
  const [previewActive, setPreviewActive] = React.useState<boolean>(false);

  // Track preview image / fallback failures
  const [previewImageError, setPreviewImageError] = React.useState<boolean>(false);
  const [fallbackImageError, setFallbackImageError] = React.useState<boolean>(false);

  // Reset preview activation when URL/blocked changes
  React.useEffect(() => {
    setPreviewActive(false);
  }, [normalizedLiveUrl, isKnownBlocked, previewBlocked]);

  // Screenshot fallback URL (thum.io)
  const screenshotFallback = React.useMemo(() => {
    if (!normalizedLiveUrl) return undefined;
    return `https://image.thum.io/get/width/1280/crop/900/${encodeURIComponent(normalizedLiveUrl)}`;
  }, [normalizedLiveUrl]);

  // Pick the best (available) fallback image
  const fallbackSrc = React.useMemo(() => {
    if (project.previewImage && !previewImageError) return project.previewImage;
    if (screenshotFallback && !fallbackImageError) return screenshotFallback;
    return undefined;
  }, [project.previewImage, screenshotFallback, previewImageError, fallbackImageError]);

  // Notify parent for compatibility; also keeps the state internal
  const activatePreview = React.useCallback(() => {
    setPreviewActive(true);
    onTogglePreview?.(project.id);
  }, [onTogglePreview, project.id]);

  const deactivatePreview = React.useCallback(() => {
    setPreviewActive(false);
    onClosePreview?.();
  }, [onClosePreview]);

  // Close preview on Escape
  React.useEffect(() => {
    if (!previewActive) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") deactivatePreview();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previewActive, deactivatePreview]);

  // Reset image error states whenever the image sources change
  React.useEffect(() => {
    setPreviewImageError(false);
    setFallbackImageError(false);
  }, [project.previewImage, normalizedLiveUrl]);

  return (
    <div className="mb-6 bg-slate-900 border border-slate-800 rounded-xl p-0 shadow-lg hover:shadow-2xl transition-transform transform-gpu hover:-translate-y-0.5 overflow-hidden">
      {/* Card header (meta + small thumbnail) */}
      <div className="flex items-center justify-between gap-4 p-4">
        <div className="flex items-center gap-3">
          {project.previewImage && !previewImageError ? (
            <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0 border border-slate-700">
              <img
                src={project.previewImage}
                alt={`${project.name} preview`}
                className="w-full h-full object-cover"
                onError={() => setPreviewImageError(true)}
                onLoad={() => setPreviewImageError(false)}
                loading="lazy"
              />
            </div>
          ) : (
            <div className="w-16 h-12 rounded-lg bg-slate-800 border border-slate-700 shrink-0 flex items-center justify-center">
              {/* default browser window icon (shown when previewImage not provided or failed) */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-slate-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="4" width="18" height="14" rx="2" />
                <path d="M3 8h18" />
              </svg>
            </div>
          )}

          <div>
            <h3 className="text-lg font-semibold text-slate-100">{project.name}</h3>
            <p className="text-sm text-slate-400">
              @{project.handle} ·{" "}
              <span className="text-xs text-slate-500">{project.time}</span>
            </p>
          </div>
        </div>

        {/* actions */}
        <div className="flex items-center gap-4">
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
          >
            View repo
          </a>
          {hasLive && (
            <a
              href={normalizedLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 rounded-md transition-colors"
            >
              Open live
            </a>
          )}
        </div>
      </div>

      {/* Project description */}
      <div className="px-4 pb-4">
        <p className="text-slate-300 text-sm leading-relaxed">{project.text}</p>
      </div>

      {/* Always-on preview: show when we have either a live URL or a preview image */}
      {(hasLive || project.previewImage) && (
        <div className="relative w-full">
          <div className="border-t border-slate-800 bg-white/5">
            <div className="relative w-full h-80 md:h-[420px]">
              {/* If liveUrl exists: use iframe unless host blocks it */}
              {hasLive ? (
                !previewBlocked ? (
                  <>
                    <iframe
                      ref={iframeRef}
                      src={normalizedLiveUrl}
                      title={`Live preview: ${project.name}`}
                      className={`w-full h-full bg-white transition-filter duration-300 ease-out ${
                        previewActive ? "filter-none pointer-events-auto" : "blur-sm pointer-events-none"
                      }`}
                      allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                    />

                    {/* overlay gradients and badge */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-slate-900/90 to-transparent" />
                    <span className="pointer-events-none absolute left-4 top-4 bg-black/30 border border-slate-700 text-xs text-slate-200 px-2 py-1 rounded-md backdrop-blur-sm">
                      Live Preview
                    </span>

                    {/* Activate overlay */}
                    {!previewActive && (
                      <div
                        className="absolute inset-0 flex items-center justify-center cursor-pointer"
                        onClick={() => activatePreview()}
                        role="button"
                        aria-label={`Activate live preview for ${project.name}`}
                      >
                        <div className="bg-black/60 rounded-md px-3 py-2 text-sm text-slate-100">
                          Click to interact with preview
                        </div>
                      </div>
                    )}

                    {/* Close button when active */}
                    {previewActive && (
                      <button
                        className="absolute right-4 top-4 bg-black/30 border border-slate-700 text-xs text-slate-200 px-2 py-1 rounded-md backdrop-blur-sm z-30"
                        onClick={(e) => {
                          e.stopPropagation();
                          deactivatePreview();
                        }}
                        aria-label="Close preview"
                      >
                        Close preview
                      </button>
                    )}

                    {/* Loading overlay */}
                    {previewLoading && (
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <div className="bg-black/50 rounded-md px-3 py-2 text-sm text-slate-100">
                          Loading preview...
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  /* Fallback UI when embedding is blocked or fails */
                  <div className="absolute inset-0 flex items-center justify-center px-4">
                    <div className="text-center bg-slate-800/80 border border-slate-700 rounded-lg px-4 py-6 w-full max-w-3xl">
                      <strong className="text-slate-100 block mb-2">Preview unavailable</strong>
                      <p className="text-slate-400 text-sm mb-4">
                        This site does not allow being embedded in an iframe, or the preview couldn't be loaded.
                      </p>

                      {/* Screenshot fallback */}
                      {fallbackSrc ? (
                        <div className="mb-4 rounded-md overflow-hidden border border-slate-700">
                          <img
                            src={fallbackSrc}
                            alt={`Screenshot preview of ${project.name}`}
                            className="w-full h-[220px] md:h-[300px] object-cover bg-slate-900"
                            loading="lazy"
                            onError={(e) => {
                              // If it attempted to load the project's previewImage, mark that errored, otherwise mark the fallback errored
                              if (e.currentTarget.src === project.previewImage) {
                                setPreviewImageError(true);
                              } else {
                                setFallbackImageError(true);
                              }
                            }}
                            onLoad={() => {
                              setPreviewImageError(false);
                              setFallbackImageError(false);
                            }}
                          />
                        </div>
                      ) : (
                        <div className="mb-4 rounded-md overflow-hidden border border-slate-700 bg-slate-800 h-[220px] md:h-[300px] flex items-center justify-center">
                          {/* default browser window icon */}
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-8 w-8 text-slate-400"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <rect x="3" y="4" width="18" height="14" rx="2" />
                            <path d="M3 8h18" />
                          </svg>
                        </div>
                      )}

                      <div className="flex items-center justify-center gap-3">
                        <a
                          href={normalizedLiveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 rounded-md transition-colors"
                        >
                          Open live
                        </a>
                        <button
                          onClick={() => {
                            window.open(normalizedLiveUrl, "_blank", "noopener,noreferrer");
                          }}
                          className="text-sm bg-slate-700 hover:bg-slate-600 text-slate-100 px-3 py-1 rounded-md transition-colors"
                        >
                          Open in new tab
                        </button>
                      </div>
                    </div>
                  </div>
                )
              ) : (
                /* No live URL: show the preview image (or placeholder) */
                <>
                  {project.previewImage && !previewImageError ? (
                    <img
                      src={project.previewImage}
                      alt={`${project.name} preview`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onError={() => setPreviewImageError(true)}
                      onLoad={() => setPreviewImageError(false)}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center px-4">
                      <div className="text-center bg-slate-800/80 border border-slate-700 rounded-lg px-4 py-6 w-full max-w-3xl">
                        <strong className="text-slate-100 block mb-2">Preview image not available</strong>
                        <p className="text-slate-400 text-sm mb-4">
                          No live preview is provided and no preview image could be loaded for this project.
                        </p>
                        <div className="flex items-center justify-center gap-3">
                          <a
                            href={repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 rounded-md transition-colors"
                          >
                            View repo
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;
