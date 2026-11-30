# SPEC — Calm Tiles (home-screen web app)

Status: **Draft for approval** · Written and updated: Monday 30 November 2026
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
- Repository: `quiet-logic/calm-log` (name kept as-is by the parent, 30 November 2026; the app itself is called "Calm Tiles").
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

**Firm rule: no screen ever shows more than 6 things to tap.**

The child's path is always: **feelings check → tiles for that feeling →
(opens a show or game) → back to the feelings check.**

### 3.1 Screen 1 — Feelings check ("How do you feel?")

```
 landscape                                   portrait
 ┌──────────────────────────────────────┐    ┌────────────┐
 │  ┌────────┐  ┌────────┐  ┌────────┐  │    │ ┌────────┐ │
 │  │   😄   │  │   😟   │  │   😡   │  │    │ │   😄   │ │
 │  │ Green  │  │ Amber  │  │  Red   │  │    │ └────────┘ │
 │  └────────┘  └────────┘  └────────┘  │    │ ┌────────┐ │
 └──────────────────────────────────────┘    │ │   😟   │ │
                                             │ └────────┘ │
                                             │ ┌────────┐ │
                                             │ │   😡   │ │
                                             │ └────────┘ │
                                             └────────────┘
```

- **3 options**: Green 😄 (happy), Amber 😟 (worried), Red 😡 (angry) —
  clear, strong expressions chosen by the parent — as big pictures on **muted**
  green, amber and red backgrounds (see §5). Each has a face *and* a colour,
  so it never relies on colour alone. The small word under each is for the
  parent and screen readers; the child doesn't need to read it.
- No question text is required; the faces are the question.
- Layout: landscape → 3 side by side; portrait → 3 stacked.
- This is **always** the first screen: when the app is opened, and **every
  time the child comes back to it** (e.g. after watching a show and returning
  to the launcher). The app does this by resetting to this screen whenever it
  comes back into view.
- **The choice is never stored, recorded or sent** (see §8). It only decides
  which tiles are shown next, and is forgotten immediately.
- The faces may later be swapped for original drawn pictures; emoji first.
- **Hidden parent entrance:** pressing and holding the **top-left corner**
  (an empty area, not a button) for about 3 seconds opens the parent PIN pad
  (§3.4). Nothing is drawn there, so it isn't a 4th option for the child.

### 3.2 Screen 2 — Tiles for that feeling

```
 landscape (3 × 2)                           portrait (2 × 3)
 ┌──────────────────────────────────────┐    ┌──────────────────┐
 │  ┌────────┐  ┌────────┐  ┌────────┐  │    │ ┌──────┐┌──────┐ │
 │  │   🐻   │  │   🚂   │  │   🐟   │  │    │ │  🐻  ││  🚂  │ │
 │  │ Bears  │  │ Trains │  │  Fish  │  │    │ └──────┘└──────┘ │
 │  └────────┘  └────────┘  └────────┘  │    │ ┌──────┐┌──────┐ │
 │  ┌────────┐  ┌────────┐  ┌────────┐  │    │ │  🐟  ││  …   │ │
 │  │   …    │  │   …    │  │   🏠   │  │    │ └──────┘└──────┘ │
 │  │        │  │        │  │  Back  │  │    │ ┌──────┐┌──────┐ │
 │  └────────┘  └────────┘  └────────┘  │    │ │  …   ││  🏠  │ │
 └──────────────────────────────────────┘    │ └──────┘└──────┘ │
                                             └──────────────────┘
```

- **Up to 5 tiles + 1 Back tile = at most 6 options.**
- Shows the enabled tiles whose `feelings` list includes the chosen feeling
  (§4), in the order they appear in `tiles.json`. If more than 5 match, only
  the first 5 are shown. **No scrolling.**
- Agreed starting guide for which tiles suit which feeling (the parent
  decides per tile in `tiles.json`; the app doesn't enforce this):

  | Feeling | Suggested tiles |
  |---------|-----------------|
  | 🟢 Green | A mix of Watch and Play |
  | 🟠 Amber | Calm + gentle Watch |
  | 🔴 Red   | Calm only |

- The **Back tile** (🏠) is always in the **last position** (bottom-right),
  same size as the others, on a plain neutral background. Tapping it returns
  to the feelings check.
- The screen's background is a very faint tint of the chosen feeling's
  colour, so the child can see which choice they made. Tiles stay neutral.
- Tapping a tile: a gentle press response (§5), then its link opens.
- If no tiles match, the screen shows only the Back tile in a calm, empty
  space. No message.
- Layout: landscape → 3 columns × 2 rows; portrait → 2 columns × 3 rows.
  Tiles grow to fill the screen; aim for ≥ 160 pt on the short side (far
  above Apple's 44 pt minimum tap target).

### 3.3 When something goes wrong (never a scary screen)

- `tiles.json` missing, broken, or offline → use the **last good copy** saved
  on the iPad. The child sees the normal screens.
- No good copy has ever been loaded → the feelings check still works; the
  tile screen shows only the Back tile. No error text.
- A tile with a missing field, an unknown group or feeling, or an invalid or
  disallowed link (§6.2) is **not shown**.
- Problems are only ever reported in the parent screen (§3.4) or the
  browser's developer console, never to the child.

### 3.4 Parent screen (version 1, Stage 4)

For the parent only. The "6 options" rule applies to the child's screens, not
this one, but it keeps the same calm look.

**Getting in — PIN gate**
- Press and hold the top-left corner of the feelings check for ~3 seconds →
  a number pad appears with 4 dots.
- **Default PIN: `2468`.** Until the parent changes it, the parent screen
  shows a gentle reminder to set their own.
- The PIN is stored on the iPad only, scrambled (salted SHA-256 hash), never
  as the plain number. It's never sent anywhere.
- Wrong PIN → the dots clear quietly. After 3 wrong tries the pad closes and
  the corner does nothing for 60 seconds. No sounds, no red, no messages.
- A "Close" button on the pad returns to the feelings check.
- Attempts are not recorded beyond the short lockout timer.
- The default PIN appears in the public code. That's fine for keeping a
  child out, but is why changing it is recommended.

**What it shows**
1. **Tiles needing a picture** at the top: "These tiles have no picture
   yet", each with an **Add picture** button (see below).
2. **All tiles** from `tiles.json`: picture/emoji, label, group, feelings,
   shown or hidden — and **why** a tile is hidden (e.g. "link not allowed",
   "unknown feeling").
3. When `tiles.json` was last loaded, and whether the last attempt failed
   (e.g. "Using saved copy — the newest file has a mistake").
4. A per-feeling preview count (e.g. "Red: 3 tiles") with a warning if a
   feeling has more than 5 (extras aren't shown).
5. **Change PIN.**
6. **Check for app updates** (refreshes the app's saved files).
7. **Exit** → back to the feelings check.

It does **not** edit `tiles.json` (there's no server); tile changes are made
in GitHub.

**Pictures for tiles (stored on this iPad only)**
- **Add picture** opens the iPad's own picker (Photo Library / Take Photo /
  Choose File). Suggested: screenshot the show's page in the Netflix app, or
  photograph a toy or book of the character.
- The app centre-crops it to a square, shrinks it (≈ 512 × 512), and
  **softens its colours** (lower saturation and contrast) to match the calm
  design. A preview is shown before saving, with **Use** / **Cancel**.
- Saved in the app's on-device storage (IndexedDB), keyed by tile `id`.
  **Never uploaded, never put in the repo, never published.**
- Each picture can be **Replaced** or **Removed**. A tile without a picture
  falls back to its `icon` emoji/image from `tiles.json`.
- When a new tile appears in `tiles.json` without a picture, it's listed at
  the top of the parent screen (the prompt). Nothing is shown to the child.
- **Emoji suggestions:** for tiles with no picture, the parent screen may
  suggest an emoji from the label using a small built-in word list (e.g.
  "train" → 🚂). Offline, no lookups. The suggestion is only shown to the
  parent to copy into `tiles.json`.
- Caveats: deleting the Calm Tiles icon from the Home Screen erases the
  pictures and PIN; the iPad may clear website storage that goes unused for
  a long time (Home Screen web apps are believed to be treated more gently
  than Safari — **not confirmed**).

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
      "feelings": ["green", "amber"],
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
| `group`   | yes | Exactly one of `watch`, `play`, `calm`. Not shown to the child; it's for the parent's organising and decides which link types are allowed (§6.1). Anything else → tile not shown. |
| `feelings`| yes | A list of one or more of `"green"`, `"amber"`, `"red"`. The tile appears on the tile screen for each feeling listed. Empty list or unknown values only → tile not shown. |
| `link`    | yes | A direct link to one approved thing (see §6). Empty string `""` = placeholder: the tile shows but tapping does nothing. |
| `icon`    | yes | Either an emoji (e.g. `"🐻"`) or a relative path to an original image in `docs/icons/` (e.g. `"icons/bears.png"`). A value ending in `.png`, `.jpg`, `.jpeg`, `.webp` or `.svg` is treated as an image; anything else as text/emoji. |
| `enabled` | yes | `true` to show, `false` to hide without deleting. |

Other rules:
- `version` lets the format change later without breaking old files.
- Unknown extra fields are ignored (so the format can grow).
- Order in the file = order on screen. Only the first 5 matching tiles per
  feeling are shown, so put favourites first.
- The Back tile is built into the app; it is not in `tiles.json`.
- Field names and the parent-facing rules were confirmed by the parent:
  id, label, group, link, icon, enabled, plus `feelings` (added 30 November
  2026 with the feelings check).
- JSON is fussy (a missing comma breaks the whole file). That's why the app
  falls back to the last good copy (§3.3). A short "how to edit safely" guide
  will be written for the parent.
- The three feelings (colours, faces, words) and the Back tile are fixed in
  the app in v1 (not in the file).
- Version 1 ships with **placeholder tiles** only (emoji icons, empty or
  test links), until the parent finalises the approved list.

## 5. Design rules

- **Muted colours.** Soft, low-saturation palette (e.g. warm off-white or
  soft grey-blue background, gentle pastel tile backgrounds). No pure white on
  black, no neon, no red alerts.
- **Feelings colours are muted versions**, not traffic-light colours: soft
  sage (green), soft honey (amber), soft clay/terracotta (red). Always paired
  with a face, never colour alone. Exact colours to be checked on the iPad in
  Stage 1.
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
launcher and not linked from it. The parent pastes real links (a Netflix
title link, a YouTube Kids video link, optionally a channel and a game). The
page builds each candidate format as a big labelled button. The pasted links
are remembered **on that iPad only** (so they needn't be re-pasted after each
tap), with a "Forget links" button; nothing is sent anywhere. The page shows
whether it's running in Safari or as a Home Screen app.

Each button is tapped twice: once from **Safari**, once from the
**Home Screen web app**, with Screen Time "Allowed Websites Only" on. The
parent records what happened for each:

- ✅ Opened the right app at the right show
- 🟡 Opened the app but not at the show, or asked "Open in …?" first
- 🔴 Opened a web page, was blocked, or did nothing

Candidates to test:

| # | Format | Service |
|---|--------|---------|
| N1 | `https://www.netflix.com/title/<n>` — normal link | Netflix |
| N2 | same, opened as a new window (`target="_blank"`) | Netflix |
| N3 | same, opened by the page's code (`location.href`) | Netflix |
| N4 | `nflx://www.netflix.com/title/<n>` | Netflix |
| N5 | `nflx://title/<n>` (a guess) | Netflix |
| Y1 | `https://www.youtubekids.com/watch?v=<id>` — normal link | YouTube Kids |
| Y2 | same, opened as a new window | YouTube Kids |
| Y3 | same, opened by the page's code | YouTube Kids |
| Y4 | `youtubekids://watch?v=<id>` (a guess) | YouTube Kids |
| Y5 | `youtubekids://` (app only) | YouTube Kids |
| C1 | `https://www.youtubekids.com/channel/<id>` — normal link | YouTube Kids |
| C2 | same, opened as a new window | YouTube Kids |
| G1 | the game link — normal link | Games |
| G2 | same, opened as a new window | Games |

(N3/Y3 matter because the launcher may open links from code, e.g. to stop a
double tap opening twice.)

The results go into this section, and §6.1 is updated, **before** the
launcher's link handling is built. If no format works from the Home Screen web
app for a service, we stop and decide together (options include accepting a
"Open in …?" prompt, or a different approach for that service).

## 7. Offline

- The launcher itself (page, styles, script, icons, feelings faces and the
  last good `tiles.json`) works with no internet, via a **service worker**.
- `tiles.json` is fetched **network-first**: when online, the newest version
  is always used (so the parent's edits appear on the next open); when
  offline, the saved copy is used.
- The app shell is cached with a version number. Every change to app files
  bumps the version so the iPad picks up the update.
- Opening a show or game still needs the internet; that's outside the app.
  No "you're offline" messages are shown to the child.
- Note: on iPad, a Home Screen web app keeps its own storage, separate from
  Safari. Removing it from the Home Screen erases that storage (saved
  `tiles.json`, tile pictures and the parent PIN).

## 8. Privacy and safety rules

- **No analytics, no tracking, no accounts, no cookies, no third-party
  scripts, no API keys, no AI calls, no ads.** The app makes requests only to
  its own files on GitHub Pages.
- **No personal data about the child** is stored or sent anywhere. The app
  doesn't record taps, usage, times or history. The only things it stores,
  on the iPad only, are: its own files, the last good `tiles.json`, the
  parent's tile pictures, the scrambled PIN, and a short wrong-PIN lockout
  timer.
- **The feelings choice is never saved** — not in storage, not in the
  address bar, not in a log, not sent anywhere. It lives only in memory
  until the screen changes, and is forgotten on return to the feelings check.
  How the child feels is personal data about the child.
- The child's **name is not used** in the app, its title, or its files. (The
  repo and website are public.)
- **This repository and site are public.** Anyone with the address can see
  `tiles.json` (i.e. which shows are approved) and anything in `/docs`.
  Rule for the repo: **no photos of the child, no family photos, nothing that
  identifies the family or location.**
- **No show artwork, screenshots or logos in the repo or on the website.**
  Repo icons are emoji or original simple images only. (Changed 30 November
  2026 at the parent's request:) the parent **may** add their own pictures —
  including screenshots of a show — through the parent screen (§3.4). These
  stay **on the iPad only** and are never uploaded or published.
- **The app never fetches pictures from the internet** (no Wikimedia,
  Netflix or YouTube thumbnails). Considered and left out on 30 November 2026
  to keep the no-third-party rule; may be revisited by the parent.
- **No links that open the full YouTube app or a Netflix home page** (§6.2).
- All external content (other sites' pages, images, fonts) is **forbidden**
  inside the launcher. Strict Content Security Policy to enforce it (images
  allowed only from the app itself and from on-device `blob:` pictures).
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
  "featured": ["bears-show", "trains-game"],
  "calm_tile": {
    "id": "calm-down",
    "label": "Calm",
    "feelings": ["amber", "red"],
    "link": "https://www.youtubekids.com/watch?v=...",
    "icon": "🌙"
  }
}
```
- `featured`: tile `id`s from `tiles.json` to show first on whichever
  feelings screens they already belong to.
- `calm_tile`: one extra tile for the week, shown first on the feelings
  screens it lists (it counts toward the 5). Same link rules as any tile.
- `week_of` is just for the parent's reference (a Monday, `YYYY-MM-DD`).
- So v1 must: keep tile `id`s stable; build the tile list in one place that
  could later apply featured/extra tiles; keep v1 working unchanged if
  `focus.json` doesn't exist.

### 9.2 Parent screen — later additions

The parent screen itself is now in version 1 (§3.4). Later it may also show
`focus.json` status and a button to test each tile's link.

### 9.3 Built-in screens (idea only)

Links starting with `internal:` are reserved for possible future built-in
pages (e.g. a still "calm picture" page). Not used in v1.

## 10. Out of scope (v1)

- Blocking or restricting anything (Screen Time, YouTube Kids and Netflix
  settings do that).
- Accounts, logins, sync, multiple children, cloud storage.
- Editing tiles inside the app.
- Usage time limits, timers, rewards, schedules.
- Sound, music, voice, animation, video previews.
- Fetching pictures or thumbnails from any online service (§8).
- Search, browsing, recommendations.
- Native app, App Store, Xcode, TestFlight, build tools.
- Android or desktop support (may work, not tested).
- The `focus.json` features (designed only, §9.1).
- Controlling what happens **inside** Netflix/YouTube Kids after opening
  (autoplay, next episode, ads).

## 11. Open questions for the parent

Answered (30 November 2026):
- **No screen may show more than 6 options in total.**
- **Feelings check confirmed:** green/amber/red check first (§3.1); tiles
  per feeling as in the §3.2 table; 5 tiles + Back tile; always restart at
  the feelings check when the child comes back to the launcher.
- App name: **"Calm Tiles"** (shown under the Home Screen icon and as the
  page title). The repository keeps its name, `calm-log`.
- Build plan approved; updated with a parent-screen stage (§12).
- Faces: 😄 green, 😟 amber, 😡 red (angry) — strong, clear emotions.
- Parent screen with a **default PIN** is in version 1 (§3.4), including
  adding tile pictures from the iPad (stored on the iPad only).
- Automatic pictures from online sources: **left out** (§8).
- iPadOS: "latest"; exact version to be checked (§2).
- Screen Time: "Allowed Websites Only" is used; the launcher will be added
  (§6.3 item 10).

Still open:
1. Exact iPadOS version number.
2. For the Stage 0 link test: one approved Netflix title link and one
   YouTube Kids video or channel link. (In the Netflix app: open the show →
   Share → Copy. YouTube Kids may not offer sharing; then we'll find it on
   the YouTube Kids website.)

## 12. Build plan (approved 30 November 2026; parent screen added same day)

| Stage | What | Status |
|-------|------|--------|
| 0 | Link test page (§6.4) | Built; waiting for iPad results |
| 1 | Feelings check + tile screen, placeholder tiles, design | Not started |
| 2 | Home Screen app + offline (service worker), return-to-feelings | Not started |
| 3 | Link handling (from Stage 0 results) + safety rules | Not started |
| 4 | Parent screen: hidden corner + PIN, tile status, on-iPad pictures | Not started |
| 5 | Parent guide for editing `tiles.json` + one review agent (gaps listed, not fixed) | Not started |

Each stage: build → commit/push → exact iPad test steps → wait for results.
