/** HTTPS Universal Links on utg.yadev.tech ↔ custom scheme the iOS app already handles. */
export const APPLE_TEAM_ID = "RGSEF8E3RM";
export const BUNDLE_ID = "com.ya-techno.UTG-SwitUI";
export const APPLE_APP_ID = `${APPLE_TEAM_ID}.${BUNDLE_ID}`;
export const ASSOCIATED_DOMAIN = "applinks:utg.yadev.tech";

export type UniversalRoute = {
  https: string;
  gamedb: string;
  /** AASA path pattern (iOS 12 `paths` / iOS 13+ `components`). */
  aasa: string;
  label: string;
  blurb: string;
};

export const UNIVERSAL_ROUTES: UniversalRoute[] = [
  { https: "/game/{id}", gamedb: "gamedb://game/{id}", aasa: "/game/*", label: "Game", blurb: "A game page. {id} is the numeric IGDB game id." },
  { https: "/discover", gamedb: "gamedb://discover", aasa: "/discover", label: "Discover", blurb: "Browse the IGDB catalog by platform and genre." },
  { https: "/search?q={query}", gamedb: "gamedb://search?q={query}", aasa: "/search", label: "Search", blurb: "Search the catalog. q is optional." },
  { https: "/upcoming", gamedb: "gamedb://upcoming", aasa: "/upcoming", label: "Upcoming", blurb: "Release calendar for the coming weeks." },
  { https: "/play-next", gamedb: "gamedb://play-next", aasa: "/play-next", label: "Play Next", blurb: "Personal picks built from your library." },
  { https: "/favorites", gamedb: "gamedb://favorites", aasa: "/favorites", label: "Watchlist", blurb: "Games you follow." },
  { https: "/watchlist", gamedb: "gamedb://watchlist", aasa: "/watchlist", label: "Watchlist (alias)", blurb: "Same screen as /favorites." },
  { https: "/collections", gamedb: "gamedb://collections", aasa: "/collections", label: "Collections", blurb: "Your iCloud collections." },
  { https: "/deals", gamedb: "gamedb://deals", aasa: "/deals", label: "Hot Deals", blurb: "Live store discounts, ranked." },
  { https: "/deals/{id}", gamedb: "gamedb://deals/{id}", aasa: "/deals/*", label: "Deal", blurb: "A single deal. {id} is the deal id in the app." },
  { https: "/price-watch", gamedb: "gamedb://price-watch", aasa: "/price-watch", label: "Price Watch", blurb: "Games you track for a target price." },
  { https: "/free-games", gamedb: "gamedb://free-games", aasa: "/free-games", label: "Free Games", blurb: "Current giveaways and free-to-keep offers." },
  { https: "/news", gamedb: "gamedb://news", aasa: "/news", label: "News", blurb: "Gaming news feed." },
  { https: "/news/{id}", gamedb: "gamedb://news/{id}", aasa: "/news/*", label: "News item", blurb: "A single news item. {id} is the item id in the app." },
  { https: "/events", gamedb: "gamedb://events", aasa: "/events", label: "Events", blurb: "Showcases and gaming events." },
  { https: "/premium", gamedb: "gamedb://premium", aasa: "/premium", label: "UTG Pro+", blurb: "In-app Pro+ screen. Billing is Apple In-App Purchase only." },
];

const AASA_PATHS = [...new Set(UNIVERSAL_ROUTES.map((route) => route.aasa))];

export function aasaDocument() {
  return {
    applinks: {
      apps: [] as string[],
      details: [
        {
          appID: APPLE_APP_ID,
          paths: AASA_PATHS,
          appIDs: [APPLE_APP_ID],
          components: AASA_PATHS.map((path) => ({
            "/": path,
            comment: UNIVERSAL_ROUTES.find((route) => route.aasa === path)?.label ?? path,
          })),
        },
      ],
    },
  };
}

export function llmsTxt(siteUrl: string): string {
  const rows = UNIVERSAL_ROUTES.map((route) => {
    const left = `${siteUrl}${route.https}`.padEnd(46);
    return `${left} → ${route.gamedb}`;
  }).join("\n");

  return `# UTG – Up To Game Pro

> Marketing and legal site for the iOS 26+ App Store game companion.
> Operator: Yad3V, Saudi Arabia. Support: utg@yadev.tech
> App Store: https://apps.apple.com/app/utg-up-to-game-pro/id1480143119

UTG does not sell games. Catalog and AI output can be wrong.
This website has no auth, no card forms, and no checkout. UTG Pro+ is Apple In-App Purchase only.

## Universal Links (https → gamedb://)

${rows}

## What the website can do

- Serve apple-app-site-association at https://utg.yadev.tech/.well-known/apple-app-site-association
  (HTTPS 200, application/json, no redirect). Production uses Caddy (see Caddyfile) or Apache (.htaccess).
- Smart App Banner: apple-itunes-app app-id=1480143119 with app-argument = the current page URL.
- Fallback HTML for the paths above if the app is not installed.

## What the iOS project already includes

- Associated Domains: ${ASSOCIATED_DOMAIN} (plus www and ya-techno.com)
- NSUserActivityTypeBrowsingWeb in Info.plist
- SceneDelegate / AppDelegate map https://utg.yadev.tech paths to gamedb://
- Marketing/legal paths stay in Safari

Until that build is the App Store binary, /game/{id} is still a web fallback
with an Open in UTG (gamedb://) button. Safari already on this domain typically
will not hand off; try the link from Notes or Messages after install.

## Marketing pages (not app routes)

- ${siteUrl}/
- ${siteUrl}/features
- ${siteUrl}/pricing
- ${siteUrl}/download
- ${siteUrl}/ar/download
- ${siteUrl}/support
- ${siteUrl}/ar/support
- ${siteUrl}/privacy
- ${siteUrl}/terms
- ${siteUrl}/subscription
- ${siteUrl}/universal-links

## Game guides (bilingual Arabic/English)

- ${siteUrl}/guides — index of all guides
- ${siteUrl}/guides/game-releases-january-2027 — January 2027 game releases
- ${siteUrl}/guides/biggest-games-2027 — biggest games of 2027
- ${siteUrl}/guides/upcoming-ps5-games-2027 — upcoming PS5 games 2027
- ${siteUrl}/guides/upcoming-xbox-games-2027 — upcoming Xbox games 2027
- ${siteUrl}/guides/upcoming-switch-2-games-2027 — upcoming Switch 2 games 2027
- ${siteUrl}/guides/upcoming-rpg-games-2027 — upcoming RPGs 2027
- ${siteUrl}/guides/upcoming-horror-games-2027 — upcoming horror games 2027
- ${siteUrl}/guides/cozy-games — cozy games
- ${siteUrl}/guides/games-like-elden-ring — games like Elden Ring
- ${siteUrl}/guides/steam-wishlist-2027 — Steam wishlist 2027
- ${siteUrl}/guides/gaming-setup-essentials — gaming setup essentials
- ${siteUrl}/guides/small-gaming-room-setup — small gaming room setup
`;
}
