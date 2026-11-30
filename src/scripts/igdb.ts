/**
 * Live IGDB data for the website, through the same Cloudflare proxy the iOS app uses
 * (it holds the Twitch credentials and allows CORS). Everything here runs in the browser.
 */
const PROXY = "https://utgapp.youssefzx.workers.dev/igdb";

export type IGDBGame = {
  id: number;
  name: string;
  slug?: string;
  summary?: string;
  storyline?: string;
  first_release_date?: number;
  total_rating?: number;
  total_rating_count?: number;
  hypes?: number;
  cover?: { image_id: string };
  screenshots?: { image_id: string }[];
  artworks?: { image_id: string }[];
  videos?: { video_id: string; name?: string }[];
  platforms?: { abbreviation?: string; name: string }[];
  genres?: { name: string }[];
  involved_companies?: { developer?: boolean; publisher?: boolean; company: { name: string } }[];
};

const LIST_FIELDS = "name,slug,cover.image_id,first_release_date,platforms.abbreviation,platforms.name,hypes,total_rating";

export async function igdb<T = IGDBGame>(query: string, endpoint = "games"): Promise<T[]> {
  const res = await fetch(PROXY, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ endpoint, query }),
  });
  if (!res.ok) throw new Error(`IGDB ${res.status}`);
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

export function image(id: string | undefined, size: "cover_big" | "screenshot_med" | "screenshot_big" | "1080p" | "720p" = "cover_big") {
  return id ? `https://images.igdb.com/igdb/image/upload/t_${size}/${id}.jpg` : "";
}

const day = 86400;
const now = () => Math.floor(Date.now() / 1000);

export function releasingSoon(days = 14, limit = 16) {
  const t = now();
  return igdb(
    `fields ${LIST_FIELDS}; where first_release_date >= ${t - day} & first_release_date < ${t + days * day} & cover != null & hypes > 0; sort hypes desc; limit ${limit};`
  ).then((games) => games.sort((a, b) => (a.first_release_date ?? 0) - (b.first_release_date ?? 0)));
}

export function mostAnticipated(limit = 16) {
  const t = now();
  return igdb(`fields ${LIST_FIELDS}; where first_release_date > ${t} & cover != null; sort hypes desc; limit ${limit};`);
}

export function recentlyReleasedTopRated(limit = 16) {
  const t = now();
  return igdb(
    `fields ${LIST_FIELDS}; where first_release_date > ${t - 120 * day} & first_release_date <= ${t} & total_rating_count > 5 & cover != null; sort total_rating desc; limit ${limit};`
  );
}

export function searchGames(text: string, limit = 24) {
  const safe = text.replace(/["\\;]/g, " ").trim().slice(0, 80);
  return igdb(`search "${safe}"; fields ${LIST_FIELDS}; where cover != null; limit ${limit};`);
}

export async function gameById(id: string) {
  if (!/^\d+$/.test(id)) return null;
  const [game] = await igdb(
    `fields name,slug,summary,storyline,first_release_date,total_rating,total_rating_count,hypes,cover.image_id,screenshots.image_id,artworks.image_id,videos.video_id,videos.name,platforms.abbreviation,platforms.name,genres.name,involved_companies.developer,involved_companies.publisher,involved_companies.company.name; where id = ${id}; limit 1;`
  );
  return game ?? null;
}

export function formatDate(unix?: number, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) {
  if (!unix) return "TBA";
  return new Date(unix * 1000).toLocaleDateString(undefined, { ...opts, timeZone: "UTC" });
}

export function relativeDay(unix?: number) {
  if (!unix) return "TBA";
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const diff = Math.round((unix * 1000 - today.getTime()) / (day * 1000));
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  if (diff > 1 && diff < 7) return new Date(unix * 1000).toLocaleDateString(undefined, { weekday: "short", timeZone: "UTC" });
  return formatDate(unix, { day: "numeric", month: "short" });
}

const escapeHTML = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function platformsLine(game: IGDBGame, max = 3) {
  const names = (game.platforms ?? []).map((p) => p.abbreviation || p.name).filter(Boolean);
  const shown = names.slice(0, max).join(" · ");
  return names.length > max ? `${shown} +${names.length - max}` : shown;
}

/** A poster card that links to the game's universal-link page. */
export function posterHTML(game: IGDBGame, badge: "relative" | "date" | "none" = "relative") {
  const date = badge === "none" ? "" : badge === "relative" ? relativeDay(game.first_release_date) : formatDate(game.first_release_date);
  return `<a class="poster" href="/game/${game.id}">
    <div class="poster-art">
      <img src="${image(game.cover?.image_id)}" alt="" loading="lazy" decoding="async" width="264" height="352">
      ${date ? `<span class="poster-date">${escapeHTML(date)}</span>` : ""}
    </div>
    <h3>${escapeHTML(game.name)}</h3>
    <p>${escapeHTML(platformsLine(game))}</p>
  </a>`;
}

export function skeletonHTML(count = 6) {
  return Array.from({ length: count }, () => `<div class="poster" aria-hidden="true"><div class="poster-art skeleton"></div><h3>&nbsp;</h3></div>`).join("");
}

export { escapeHTML };

/** Fill every `[data-rail]` on the page: soon | anticipated | top | search. */
export function hydrateRails(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>("[data-rail]").forEach(async (el) => {
    const kind = el.dataset.rail;
    el.innerHTML = skeletonHTML();
    el.setAttribute("aria-busy", "true");
    try {
      const query = el.dataset.query ?? new URLSearchParams(location.search).get("q") ?? "";
      const games =
        kind === "soon"
          ? await releasingSoon(Number(el.dataset.days ?? 14))
          : kind === "anticipated"
            ? await mostAnticipated()
            : kind === "top"
              ? await recentlyReleasedTopRated()
              : kind === "search" && query
                ? await searchGames(query)
                : [];
      const badge = kind === "top" || kind === "search" ? "date" : "relative";
      el.innerHTML = games.length
        ? games.map((g) => posterHTML(g, badge)).join("")
        : `<p class="notice">${kind === "search" && !query ? "Type a game name above." : "Nothing to show right now."}</p>`;
    } catch {
      el.innerHTML = `<p class="notice">Couldn't load live data. <a href="">Try again</a>.</p>`;
    } finally {
      el.removeAttribute("aria-busy");
    }
  });
}
