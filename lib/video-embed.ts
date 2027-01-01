/**
 * Turns a stored video link into its provider's embed URL, starting at the given second.
 * The URL is rebuilt from the video ID, so a stored link never reaches the iframe directly.
 * Returns null for anything that is not a YouTube, Vimeo or Bunny video.
 */
export function getVideoEmbedUrl(videoUrl: string, startSeconds = 0) {
  if (!URL.canParse(videoUrl)) return null;
  const { protocol, hostname, pathname, searchParams } = new URL(videoUrl);
  if (protocol !== "https:") return null;

  const host = hostname.replace(/^(www|m)\./, "");
  const path = pathname.split("/").filter(Boolean);

  switch (host) {
    case "youtu.be":
      return youtubeEmbed(path[0], startSeconds);

    case "youtube.com":
    case "youtube-nocookie.com": {
      const isVideoPath = ["embed", "shorts", "live"].includes(path[0]);
      return youtubeEmbed(isVideoPath ? path[1] : searchParams.get("v"), startSeconds);
    }

    case "vimeo.com":
      return vimeoEmbed(path[0], path[1], startSeconds);

    case "player.vimeo.com":
      return path[0] === "video" ? vimeoEmbed(path[1], searchParams.get("h"), startSeconds) : null;

    case "iframe.mediadelivery.net":
    case "player.mediadelivery.net": {
      const [kind, library, video] = path;
      if (!["embed", "play"].includes(kind)) return null;
      if (!/^\d+$/.test(library ?? "") || !/^[\da-f-]{36}$/i.test(video ?? "")) return null;
      // Bunny plays automatically unless told not to.
      const params = new URLSearchParams({ autoplay: "false" });
      if (startSeconds > 0) params.set("t", String(startSeconds));
      return `https://iframe.mediadelivery.net/embed/${library}/${video}?${params}`;
    }

    default:
      return null;
  }
}

function youtubeEmbed(id: string | null | undefined, startSeconds: number) {
  if (!id || !/^[\w-]{11}$/.test(id)) return null;
  const params = new URLSearchParams({ rel: "0" });
  if (startSeconds > 0) params.set("start", String(startSeconds));
  return `https://www.youtube-nocookie.com/embed/${id}?${params}`;
}

/** Unlisted Vimeo videos need their hash as well as their ID. */
function vimeoEmbed(
  id: string | undefined,
  hash: string | null | undefined,
  startSeconds: number,
) {
  if (!id || !/^\d+$/.test(id)) return null;
  const params = new URLSearchParams({ dnt: "1" });
  if (hash && /^[\da-f]+$/i.test(hash)) params.set("h", hash);
  const start = startSeconds > 0 ? `#t=${startSeconds}s` : "";
  return `https://player.vimeo.com/video/${id}?${params}${start}`;
}

/** Reads the `t` query param: "95" -> 95. Anything but whole seconds is 0. */
export function parseStartSeconds(value: string | null) {
  return value && /^\d{1,6}$/.test(value) ? Number(value) : 0;
}
