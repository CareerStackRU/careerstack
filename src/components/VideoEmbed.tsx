/**
 * The lesson video slot. When the lesson's unlisted YouTube video
 * exists, its id lives in the cert content data and this renders the
 * privacy-enhanced (youtube-nocookie) embed. Until then it renders a
 * clean placeholder in the same 16:9 frame, never a fake player.
 */
export default function VideoEmbed({
  youtubeId,
  title,
}: {
  youtubeId: string | null;
  title: string;
}) {
  if (youtubeId) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-2xl bg-cs-navy">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
          title={title}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <div className="flex aspect-video w-full flex-col items-center justify-center rounded-2xl bg-cs-navy px-6 text-center">
      <span
        aria-hidden
        className="flex h-16 w-16 items-center justify-center rounded-full bg-white/10"
      >
        <svg
          viewBox="0 0 24 24"
          className="ml-1 h-8 w-8 text-white"
          fill="currentColor"
          aria-hidden
        >
          <path d="M8 5.5v13l11-6.5-11-6.5z" />
        </svg>
      </span>
      <p className="mt-4 text-lg font-bold text-white">Video in production</p>
      <p className="mt-1 max-w-md text-sm leading-relaxed text-white/70">
        This lesson&apos;s video is being produced now. The full lecture
        notes are below, and you can mark the lesson complete when you
        have worked through them.
      </p>
    </div>
  );
}
