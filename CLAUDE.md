# CLAUDE.md — standing rules for this repository

Read this and `SPEC.md` at the start of every session, before doing anything.
`SPEC.md` says **what** to build. This file says **how to work**.

## About the owner

- The owner is a parent who works **only from an iPhone**. No computer.
  Never ask them to run commands, install tools, open a terminal, or use a
  laptop. Everything they do happens in Safari / the GitHub website / the iPad.
- They learn by doing: give clear, numbered, step-by-step instructions.
- Don't rush them. **Confirm before any long task.**
- Be honest. Say "I don't know" or "this is uncertain" rather than guess.
  Mark what's confirmed vs. uncertain, and how it will be tested.
- Get the **day and date right**. Check the session's current date before
  writing any date; write dates as e.g. "Monday 30 November 2026". Never
  guess a time of day.
- Reason carefully and fully; don't trade quality for brevity.

## Workflow (strict)

1. **Spec first.** No app code for a feature that isn't in `SPEC.md`.
   If something new is needed, propose a spec change and wait for approval.
2. **One stage at a time**, following the approved build plan (SPEC §12).
   Update the Status column in SPEC §12 as stages finish.
3. After each stage: commit, push, then give **exact iPad test steps**
   (numbered, what to tap, what they should see, what counts as pass/fail),
   then **stop and wait** for their results. Don't start the next stage
   on your own.
4. If a test fails, fix only that, re-test, and wait again.
5. Record test results and decisions in `SPEC.md` (e.g. the link test
   results in §6.3/§6.4) so future sessions know them.
6. Reviews (e.g. by a review agent) **list gaps only**; don't fix them
   without the owner's approval.

## Technical rules

- Plain static files only: HTML, CSS, vanilla JavaScript. **No build step,
  no frameworks, no npm/package.json, no bundlers, no CDNs, no TypeScript.**
- The web app lives in **`/docs`** (served by GitHub Pages). Repo-level docs
  (`SPEC.md`, `CLAUDE.md`, `README.md`) stay at the root, outside `/docs`.
- The site runs under a sub-path (`/calm-tiles/`), so **all paths are relative**.
- This repo was repurposed for this app (30 November 2026); the old Python
  learning files were deleted and remain only in git history. Don't restore
  them unless asked.
- The service worker cache name includes a version. **Bump it whenever any
  app file changes**, or the iPad will keep the old version.
- `tiles.json` is fetched network-first with a cached fallback. The app never
  writes `tiles.json` or `focus.json`.
- Invalid data must never show an error to the child (see SPEC §3.3).
- Keep code small, readable and commented in plain English, so the owner can
  follow it on a phone screen.
- You can check the app in this container's headless browser (Playwright/
  Chromium) for layout and JavaScript errors, but that is **not** an iPad
  test. Never claim something works on the iPad until the owner has tested it.

## Privacy and safety (never break these)

- No analytics, tracking, cookies, accounts, third-party scripts, external
  fonts/images, API keys, AI calls or ads in the app.
- The app sends nothing anywhere and stores nothing about the child.
  In particular, **the feelings check choice is never stored, logged, put in
  the address bar, or sent** (SPEC §8).
- **Don't put the child's name**, photos of the child, family photos, or
  anything identifying the family or location into the repo. The repo and
  site are **public**.
- No show artwork, screenshots or logos **in the repo or website**. Emoji or
  original simple images only. The parent's own tile pictures (which may be
  show screenshots) are added via the parent screen and stay **on the iPad
  only** — never upload, commit or publish them.
- The app never fetches pictures (or anything else) from third-party sites.
- The parent PIN is stored only as a salted hash on the iPad. Never log it,
  send it, or store it in plain text.
- Never add links to `youtube.com`, `youtu.be`, or Netflix home/browse pages.
  Only the link types allowed in SPEC §6.1.
- The app is the front door, not the lock. Never describe it as a parental
  control.

## Design (never break these)

- **Never more than 6 things to tap on any screen** (feelings check: 3;
  tile screen: up to 5 tiles + Back). Always restart at the feelings check
  when the app comes back into view.
- Muted colours. No animation except the gentle tap response. No sounds,
  autoplay, flashing, badges, timers or rewards. No scrolling in the child's
  view. Portrait and landscape. Big tap targets. Long-press disabled on tiles.
- Full rules: SPEC §5.

## Git

- Work on the branch the session is given; commit with clear messages; push.
- Don't open pull requests unless asked.
- Never commit secrets (there should be none — the app needs no keys).
