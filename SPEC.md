# SPEC — Calm Launcher (home-screen web app)

Status: **Draft for approval** · Written: Monday 30 November 2026
Owner: the parent (works from an iPhone only; no computer).

This document is the single source of truth for what the app is and is not.
If code and this spec disagree, the spec wins until the parent approves a change.

---

## 1. Purpose

A calm, simple "front door" for a child's iPad. It shows a few big picture
tiles. Each tile opens one specific, parent-approved show, video, channel or
game, so the child never has to browse Netflix or YouTube Kids.

- It is **the front door, not the lock.** Real restrictions live elsewhere:
  YouTube Kids "Approved content only", a Netflix Kids profile with blocked
  titles, and iPad Screen Time. The app must never be described or relied on
  as a safety control.
- The child cannot read yet, so everything must work from pictures alone.
- The child is easily overstimulated, so the app itself must be visually quiet.

## 2. Platform and hosting

- A plain static web app: HTML, CSS and plain JavaScript files. No build step,
  no frameworks, no package manager, nothing the parent must run locally.
- Hosted on **GitHub Pages** from this repository (it is public, so Pages is free).
- The app's files live in the **`/docs` folder**. GitHub Pages can only serve a
  branch's root or its `/docs` folder; `/docs` keeps the app separate from the
  repo's own notes (`SPEC.md`, `CLAUDE.md`, `README.md`), so those aren't
  published as part of the site. (The folder name is GitHub's rule; it does
  not mean "documentation" here.)
- Expected address: `https://quiet-logic.github.io/calm-log/`
  Because it lives in a sub-path, all paths in the app must be **relative**
  (e.g. `tiles.json`, not `/tiles.json`).
- Installed on the iPad via Safari → Share → **Add to Home Screen**, with
  "Open as Web App" left **on**. (On iPadOS 26 this is the default for every
  site added to the Home Screen.)
- Target: the iPad's current iPadOS in Safari. The parent reports the iPad is
  on the **latest iPadOS** (exact number to be checked: Settings → General →
  About → iPadOS Version). Write it here once known.

## 3. Screens (version 1)

### 3.1 Home screen (the only screen in v1)

```
 ┌──────────────────────────────────────────────┐
 │   [ 📺 Watch ]   [ 🎲 Play ]   [ 🌿 Calm ]     │  ← group buttons
 │                                              │
 │   ┌────────┐   ┌────────┐   ┌────────┐       │
 │   │   🐻   │   │   🚂   │   │   🐟   │       │  ← up to 6 tiles
 │   │ Bears  │   │ Trains │   │  Fish  │       │     of the chosen group
 │   └────────┘   └────────┘   └────────┘       │
 │   ┌────────┐   ┌────────┐   ┌────────┐       │
 │   │   …    │   │   …    │   │   …    │       │
 │   └────────┘   └────────┘   └────────┘       │
 └──────────────────────────────────────────────┘
```

- Top: three large **group buttons** — Watch, Play, Calm — each with a picture
  and a word. The selected group is shown with a calm, clear difference (a
  filled background), not by colour alone.
- Below: the enabled tiles of the selected group, **at most 6**, in the order
  they appear in `tiles.json`. If a group has more than 6 enabled tiles, only
  the first 6 are shown. **No scrolling.**
- Layout: landscape → 3 columns × 2 rows; portrait → 2 columns × 3 rows.
  Tiles grow to fill the screen; minimum tile size is far above Apple's 44 pt
  minimum tap target (aim for ≥ 160 pt on the short side).
- On opening, the app shows the **Watch** group. It does not remember the last
  group in v1 (predictable is calmer). A later `focus.json` may set this.
- Tapping a tile: a gentle press response (see §5), then the tile's link opens.
- A group with no enabled tiles shows a calm empty space, no message.

> **Open question:** I've read "three groups, max 6 tiles visible at once" as
> *group buttons + up to 6 tiles of the chosen group*. The alternative is a
> single screen with at most 6 tiles in total across all three groups. Please
> confirm which you meant.

### 3.2 When something goes wrong (never a scary screen)

- `tiles.json` missing, broken, or offline → use the **last good copy** saved
  on the iPad. The child sees the normal screen.
- No good copy has ever been loaded → a plain, quiet screen with a single
  simple picture (e.g. 🌙) and no error text.
- A tile with an invalid or disallowed link (see §6.3) is **not shown**.
- Problems are only ever reported in the parent screen (later) or the
  browser's developer console, never to the child.

### 3.3 Later screens (designed for, not built in v1)

- **Parent screen** behind a parent gate (see §9.2).

## 4. Tile data format — `docs/tiles.json`

One editable file. The parent edits it in the GitHub website on the iPhone.
The app never writes to it.

```json
{
  "version": 1,
  "tiles": [
    {
      "id": "bears-show",
      "label": "Bears",
      "group": "watch",
      "link": "https://www.netflix.com/title/00000000",
      "icon": "🐻",
      "enabled": true
    }
  ]
}
```

| Field     | Required | Rules |
|-----------|----------|-------|
| `id`      | yes | Unique. Lowercase letters, digits and hyphens only (e.g. `bears-show`). Never changes once used — `focus.json` will refer to it. |
| `label`   | yes | Short word or two shown under the picture. Aim for ≤ 12 characters. The child won't read it; it helps the parent and screen readers. |
| `group`   | yes | Exactly one of `watch`, `play`, `calm`. Anything else → tile not shown. |
| `link`    | yes | A direct link to one approved thing (see §6). Empty string `""` = placeholder: the tile shows but tapping does nothing. |
| `icon`    | yes | Either an emoji (e.g. `"🐻"`) or a relative path to an original image in `docs/icons/` (e.g. `"icons/bears.png"`). A value ending in `.png`, `.jpg`, `.jpeg`, `.webp` or `.svg` is treated as an image; anything else as text/emoji. |
| `enabled` | yes | `true` to show, `false` to hide without deleting. |

Other rules:
- `version` lets the format change later without breaking old files.
- Unknown extra fields are ignored (so the format can grow).
- Order in the file = order on screen.
- JSON is fussy (a missing comma breaks the whole file). That's why the app
  falls back to the last good copy (§3.2). A short "how to edit safely" guide
  will be written for the parent.
- Group names and group pictures are fixed in the app in v1 (not in the file).
- Version 1 ships with **placeholder tiles** only (emoji icons, empty or
  test links), until the parent finalises the approved list.

## 5. Design rules

- **Muted colours.** Soft, low-saturation palette (e.g. warm off-white or
  soft grey-blue background, gentle pastel tile backgrounds). No pure white on
  black, no neon, no red alerts.
- **No motion** beyond a gentle tap response: a tile slightly darkens and
  shrinks a little (about 3%) for under 150 ms. With iPad "Reduce Motion" on,
  only the darkening happens.
- **No sounds. No autoplay. No flashing. No badges, counters, timers,
  streaks, rewards, notifications, or anything that pulls attention.**
- **No scrolling, no pop-ups, no menus** in the child's view.
- Works in **portrait and landscape**; respects the iPad's safe areas.
- Big tap targets with generous gaps so a near-miss doesn't open the wrong tile.
- One tap opens one thing. Rapid repeated taps must not open the link twice.
- **Long-press does nothing**: the iPad's link-preview / copy / "Open in
  Safari" menu is suppressed on tiles, and text selection is off, so the child
  can't get to a link's address or open it somewhere else.
- No zoom gestures needed; pinch-zoom disabled on the launcher.
- High contrast between label text and tile, but no harsh contrast overall.
- System font only (no downloaded fonts).

## 6. Links: what's allowed, and what the research found

### 6.1 Allowed link types (v1 — final list depends on the iPad tests in §6.4)

| Group | Allowed | Examples |
|-------|---------|----------|
| watch / calm | Netflix **title pages** only | `https://www.netflix.com/title/<number>` (an optional 2-letter country part like `/gb/title/<number>` is allowed) |
| watch / calm | YouTube Kids **video or channel** only | `https://www.youtubekids.com/watch?v=<id>`, `https://www.youtubekids.com/channel/<id>` |
| play / calm | A specific game site page or game app link | any `https://` address on the approved list, or an app link (`something://`) |
| any | Placeholder | `""` (does nothing) |

Variant formats (e.g. Netflix's `nflx://` app scheme) may be added to this
table **only if** the iPad tests show they're needed.

### 6.2 Always refused (tile not shown)

- Anything on `youtube.com`, `m.youtube.com`, `music.youtube.com` or `youtu.be`
  (these open the **full** YouTube app or site).
- Netflix home, browse, search or profile pages (anything that isn't `/title/`).
- YouTube Kids home or search pages (anything that isn't a video or channel).
- `http://` (not secure), `javascript:`, `data:`, `file:` links.

### 6.3 Research findings (30 November 2026)

I could not find any official Netflix, Google or Apple documentation for this
exact situation: a **Home Screen web app** opening the **Netflix** or
**YouTube Kids** app at a specific show. I also tried to read the files Netflix
and YouTube Kids publish to tell iPads which of their web addresses should
open their apps; this work environment's network blocked those sites, so I
could not read them. So most of this is uncertain, and the iPad test decides.

**Fairly confident (several independent sources agree):**
1. On iPadOS 26, anything added to the Home Screen opens as a web app by
   default (from WebKit's Safari 26 release notes, as reported by several sites).
2. iPads only send a web link into an app ("Universal Links") when the link is
   **tapped** (not typed), the app is **installed**, and that company has told
   Apple the address belongs to its app. If it fails, iOS gives no error; the
   page just opens in a browser instead.
3. Tapping a `youtube.com` link opens the full YouTube app if installed. This
   is why `youtube.com` links are banned (§6.2).
4. A long-press on a Universal Link lets a person choose "Open in Safari", and
   iOS **remembers that choice** for the site. This is why long-press is
   disabled on tiles (§5), and a known thing to check if links stop opening
   the app.

**Uncertain (reports only, or conflicting):**
5. `https://www.netflix.com/title/<number>` opens the Netflix app at that show
   **when tapped in Safari** on iPad. Reported by an Apple developer forum post
   and several link-tool blogs; not confirmed by Netflix.
6. Whether that same link opens the app **from inside a Home Screen web app**.
   Several older developer reports say links leaving a Home Screen web app open
   in a small built-in Safari window rather than full Safari, and it's unclear
   whether that window hands links to apps. This is the **biggest risk**.
7. Whether `https://www.youtubekids.com/...` links open the **YouTube Kids app**
   at all. I found no source confirming it. They may only open the YouTube
   Kids **website**, which on iPad may be limited or redirect.
8. App-scheme links like `nflx://www.netflix.com/title/<number>` (widely
   quoted for Netflix) and `youtubekids://`. Not documented by either company.
   They usually show an "Open in …?" prompt that needs a tap, and the YouTube
   Kids one may only open the app's home screen, not a specific video.
9. Which Netflix profile opens. The Netflix app probably uses the last-used
   profile, or shows "Who's watching?". If the Kids profile has the title
   blocked, Netflix should refuse to play it, which is the correct outcome.
10. How Screen Time's **"Allowed Websites Only"** interacts with the launcher.
    The parent uses this setting and will add the launcher's address. Still
    unknown: whether it also blocks the hand-off from a Netflix/YouTube Kids
    web link into their apps. (If a link falls back to the *website* and that
    site isn't allowed, being blocked is a safe outcome.) Stage 0 is tested
    with this setting **on**, as the iPad will really be used.

### 6.4 How we'll test each one (Stage 0 of the build)

A separate **link test page** (`docs/linktest.html`), not part of the child's
launcher. The parent pastes one real link (a Netflix title share link, a
YouTube Kids video or channel link). The page builds each candidate format
as a big labelled button. Nothing is saved or sent anywhere.

Each button is tapped twice: once from **Safari**, once from the
**Home Screen web app**. The parent records what happened for each:

- ✅ Opened the right app at the right show
- 🟡 Opened the app but at its home screen, or asked "Open in …?" first
- 🔴 Opened a web page instead / did nothing

Candidates to test:

| # | Format | Service |
|---|--------|---------|
| N1 | `https://www.netflix.com/title/<n>` | Netflix |
| N2 | same, opened as a new window (`target="_blank"`) | Netflix |
| N3 | `nflx://www.netflix.com/title/<n>` | Netflix |
| Y1 | `https://www.youtubekids.com/watch?v=<id>` | YouTube Kids |
| Y2 | same, opened as a new window | YouTube Kids |
| Y3 | `https://www.youtubekids.com/channel/<id>` | YouTube Kids |
| Y4 | `youtubekids://` (app only) | YouTube Kids |
| G1 | one game's link the parent chooses | Games |

The results go into this section, and §6.1 is updated, **before** the
launcher's link handling is built. If no format works from the Home Screen web
app for a service, we stop and decide together (options include accepting a
"Open in …?" prompt, or a different approach for that service).

## 7. Offline

- The launcher itself (page, styles, script, icons, group pictures and the
  last good `tiles.json`) works with no internet, via a **service worker**.
- `tiles.json` is fetched **network-first**: when online, the newest version
  is always used (so the parent's edits appear on the next open); when
  offline, the saved copy is used.
- The app shell is cached with a version number. Every change to app files
  bumps the version so the iPad picks up the update.
- Opening a show or game still needs the internet; that's outside the app.
  No "you're offline" messages are shown to the child.
- Note: on iPad, a Home Screen web app keeps its own storage, separate from
  Safari. Removing it from the Home Screen erases that storage.

## 8. Privacy and safety rules

- **No analytics, no tracking, no accounts, no cookies, no third-party
  scripts, no API keys, no AI calls, no ads.** The app makes requests only to
  its own files on GitHub Pages.
- **No personal data about the child** is stored or sent anywhere. The app
  doesn't record taps, usage, times or history. The only thing it stores on
  the iPad is its own files and the last good `tiles.json`.
- The child's **name is not used** in the app, its title, or its files. (The
  repo and website are public.)
- **This repository and site are public.** Anyone with the address can see
  `tiles.json` (i.e. which shows are approved). Photos added later would be
  public too. Rule: **no photos of the child, no family photos, nothing that
  identifies the family or location.** Use pictures of objects, toys or
  drawings instead.
- **No scraped show artwork or logos.** Icons are emoji or original simple
  images only.
- **No links that open the full YouTube app or a Netflix home page** (§6.2).
- All external content (other sites' pages, images, fonts) is **forbidden**
  inside the launcher. Strict Content Security Policy to enforce it.
- Pages served over HTTPS only.
- Things the app cannot control, set on the iPad/services instead (outside
  this app): Netflix and YouTube Kids autoplay settings, profile locks, Screen
  Time limits, Guided Access.

## 9. Designed for later (not built in v1)

### 9.1 Weekly focus file — `docs/focus.json`

Written by the parent each week (drafted in a separate Claude chat, pasted
into GitHub). **Never generated or changed by the app.** If the file is
missing or broken, the app behaves exactly as v1.

Draft format:
```json
{
  "version": 1,
  "week_of": "2026-12-07",
  "start_group": "watch",
  "featured": ["bears-show", "trains-game"],
  "calm_tile": {
    "id": "calm-down",
    "label": "Calm",
    "link": "https://www.youtubekids.com/watch?v=...",
    "icon": "🌙"
  }
}
```
- `featured`: tile `id`s from `tiles.json` to show first in their group.
- `calm_tile`: one extra tile always shown in the Calm group (counts toward
  the 6). Same link rules as any tile.
- `week_of` is just for the parent's reference (a Monday, `YYYY-MM-DD`).
- So v1 must: keep tile `id`s stable; build the tile list in one place that
  could later apply featured/extra tiles; keep v1 working unchanged if
  `focus.json` doesn't exist.

### 9.2 Parent screen behind a gate

- Reached by a hidden, deliberately awkward action (e.g. **press and hold a
  small corner for 5 seconds**), then a question a non-reader can't answer
  (e.g. a written sum like "seventeen plus eight", with number buttons).
  Wrong answer → quietly back to the launcher; no hints, no counters.
- Shows: which tiles loaded, any tiles hidden for bad links (and why), the
  `tiles.json`/`focus.json` dates, a button to test each link, and a "refresh
  app" button.
- Read-only: it can't edit tiles (there's no server). Editing stays in GitHub.
- Gate attempts are not recorded or stored.

### 9.3 Built-in screens (idea only)

Links starting with `internal:` are reserved for possible future built-in
pages (e.g. a still "calm picture" page). Not used in v1.

## 10. Out of scope (v1)

- Blocking or restricting anything (Screen Time, YouTube Kids and Netflix
  settings do that).
- Accounts, logins, sync, multiple children, cloud storage.
- Editing tiles inside the app.
- Usage time limits, timers, rewards, schedules.
- Sound, music, voice, animation, video previews, thumbnails from services.
- Search, browsing, recommendations.
- Native app, App Store, Xcode, TestFlight, build tools.
- Android or desktop support (may work, not tested).
- The `focus.json` and parent screen features (designed only, §9).
- Controlling what happens **inside** Netflix/YouTube Kids after opening
  (autoplay, next episode, ads).

## 11. Open questions for the parent

Answered (30 November 2026):
- **No screen may show more than 6 options in total.** The parent is
  considering a red/amber/green feelings check before the tiles. Proposed
  design awaiting confirmation; §3 will be rewritten once agreed.
- iPadOS: "latest"; exact version to be checked (§2).
- Screen Time: "Allowed Websites Only" is used; the launcher will be added
  (§6.3 item 10).

Still open:
1. Confirm the feelings-check design (proposed in chat, 30 November 2026).
2. Exact iPadOS version number.
3. For the Stage 0 link test: can you get one approved Netflix title link and
   one YouTube Kids video or channel link? (In the Netflix app: open the show →
   Share → Copy. YouTube Kids may not offer sharing; then we'll find it on
   the YouTube Kids website.)
4. App name under the Home Screen icon. Suggestion: something neutral like
   **"Tiles"** (no child's name).
