import { igdb, formatDate, type IGDBGame } from "./igdb";

let pending: Promise<IGDBGame | null> | null = null;

/** The most hyped game releasing in the next ~2 months, shared by every mockup on the page. */
function nextRelease() {
  if (!pending) {
    const t = Math.floor(Date.now() / 1000);
    pending = igdb(
      `fields name,first_release_date; where first_release_date > ${t + 86400} & first_release_date < ${t + 60 * 86400} & hypes > 0; sort hypes desc; limit 1;`
    )
      .then((games) => games[0] ?? null)
      .catch(() => null);
  }
  return pending;
}

const shortName = (name: string) => {
  const main = name.split(/[:\-–]/)[0].trim();
  if (main.length <= 10) return main;
  return main
    .split(/\s+/)
    .map((w) => (/^\d+$/.test(w) ? w : w[0]))
    .join("")
    .toUpperCase()
    .slice(0, 6);
};

export async function fillNextRelease() {
  const roots = document.querySelectorAll<HTMLElement>("[data-next-release]");
  const today = new Date().toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" });
  roots.forEach((r) => r.querySelectorAll("[data-nr-today]").forEach((el) => (el.textContent = today)));
  const game = await nextRelease();
  roots.forEach((r) => {
    const set = (sel: string, text: string) => r.querySelectorAll(sel).forEach((el) => (el.textContent = text));
    if (!game?.first_release_date) {
      set("[data-nr-name]", "Your next release");
      return;
    }
    const days = Math.max(0, Math.ceil((game.first_release_date * 1000 - Date.now()) / 86_400_000));
    set("[data-nr-name]", game.name);
    set("[data-nr-date]", formatDate(game.first_release_date));
    set("[data-nr-days]", days === 1 ? "1 day" : `${days} days`);
    set("[data-nr-days-num]", String(days));
    set("[data-nr-unit]", days === 1 ? "day" : "days");
    set("[data-nr-short]", shortName(game.name));
  });
}
