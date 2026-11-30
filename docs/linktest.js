// Stage 0 link test page (parent-only).
// Reads the links you paste, works out the show / video / channel IDs,
// and builds one big button per link format so each can be tried on the iPad.
// Nothing is sent anywhere. Pasted links are kept in this iPad's storage only.

'use strict';

const STORE_KEY = 'linktest-links';
const fields = ['netflix', 'ytk', 'channel', 'game'];
const $ = (id) => document.getElementById(id);

// --- Where are we running: Safari, or the Home Screen web app? ---
const isHomeScreen =
  window.navigator.standalone === true ||
  window.matchMedia('(display-mode: standalone)').matches;
$('mode').textContent = isHomeScreen ? 'Home Screen app' : 'Safari';

// --- Reading IDs out of pasted links ---

// Netflix: the number after /title/ (also accepts just the number).
function netflixId(text) {
  const t = text.trim();
  if (/^\d{5,12}$/.test(t)) return t;
  const m = t.match(/netflix\.com\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?title\/(\d{5,12})/i);
  return m ? m[1] : null;
}

// YouTube video ID (11 characters). Accepts a YouTube Kids link, or a plain
// YouTube link *only to read the ID* — the buttons always use youtubekids.com.
function videoId(text) {
  const t = text.trim();
  if (/^[\w-]{11}$/.test(t)) return t;
  const m =
    t.match(/[?&]v=([\w-]{11})/) ||
    t.match(/youtu\.be\/([\w-]{11})/) ||
    t.match(/\/(?:shorts|embed)\/([\w-]{11})/);
  return m ? m[1] : null;
}

// YouTube channel ID: starts with UC, 24 characters in total.
function channelId(text) {
  const m = text.trim().match(/(UC[\w-]{22})/);
  return m ? m[1] : null;
}

// Game link: must be https:// or an app link (something://), and never
// YouTube, plain http, or anything that could run code.
function safeGameLink(text) {
  const t = text.trim();
  let url;
  try { url = new URL(t); } catch { return null; }
  const scheme = url.protocol.toLowerCase();
  if (['http:', 'javascript:', 'data:', 'file:', 'blob:', 'about:'].includes(scheme)) return null;
  if (/(^|\.)youtube\.com$|(^|\.)youtu\.be$/i.test(url.hostname)) return null;
  return url.href;
}

// --- Building the buttons ---

// how: 'link' = normal tap, 'new' = opens as a new window, 'script' = opened by code
function testCard(code, what, url, how) {
  const card = document.createElement('div');
  card.className = 'test';

  let tap;
  if (how === 'script') {
    tap = document.createElement('button');
    tap.type = 'button';
    tap.addEventListener('click', () => { window.location.href = url; });
  } else {
    tap = document.createElement('a');
    tap.href = url;
    if (how === 'new') { tap.target = '_blank'; tap.rel = 'noopener noreferrer'; }
  }
  tap.textContent = code;
  tap.style.width = '100%';

  const desc = document.createElement('div');
  desc.className = 'what';
  desc.textContent = what;

  const shown = document.createElement('code');
  shown.textContent = url;

  card.append(tap, desc, shown);
  return card;
}

function heading(text) {
  const h = document.createElement('div');
  h.className = 'group';
  h.textContent = text;
  return h;
}

function build() {
  const out = $('tests');
  out.replaceChildren();
  const problems = [];
  const v = Object.fromEntries(fields.map((f) => [f, $(f).value]));

  if (v.netflix.trim()) {
    const id = netflixId(v.netflix);
    if (!id) problems.push("Couldn't find a show number in the Netflix link.");
    else {
      const web = `https://www.netflix.com/title/${id}`;
      out.append(
        heading('Netflix'),
        testCard('N1', 'Normal web link', web, 'link'),
        testCard('N2', 'Web link, opened as a new window', web, 'new'),
        testCard('N3', 'Web link, opened by the page’s code', web, 'script'),
        testCard('N4', 'Netflix app link', `nflx://www.netflix.com/title/${id}`, 'link'),
        testCard('N5', 'Netflix app link, short form (a guess)', `nflx://title/${id}`, 'link'),
      );
    }
  }

  if (v.ytk.trim()) {
    const id = videoId(v.ytk);
    if (!id) problems.push("Couldn't find a video ID in the YouTube Kids link.");
    else {
      const web = `https://www.youtubekids.com/watch?v=${id}`;
      out.append(
        heading('YouTube Kids — video'),
        testCard('Y1', 'Normal web link', web, 'link'),
        testCard('Y2', 'Web link, opened as a new window', web, 'new'),
        testCard('Y3', 'Web link, opened by the page’s code', web, 'script'),
        testCard('Y4', 'YouTube Kids app link to the video (a guess)', `youtubekids://watch?v=${id}`, 'link'),
        testCard('Y5', 'YouTube Kids app link, app only (no video)', 'youtubekids://', 'link'),
      );
    }
  }

  if (v.channel.trim()) {
    const id = channelId(v.channel);
    if (!id) problems.push("Couldn't find a channel ID (it starts with UC) in the channel link.");
    else {
      const web = `https://www.youtubekids.com/channel/${id}`;
      out.append(
        heading('YouTube Kids — channel'),
        testCard('C1', 'Normal web link', web, 'link'),
        testCard('C2', 'Web link, opened as a new window', web, 'new'),
      );
    }
  }

  if (v.game.trim()) {
    const url = safeGameLink(v.game);
    if (!url) problems.push('The game link must start with https:// or be an app link, and can’t be YouTube.');
    else {
      out.append(
        heading('Game'),
        testCard('G1', 'Normal link', url, 'link'),
        testCard('G2', 'Opened as a new window', url, 'new'),
      );
    }
  }

  $('problems').hidden = problems.length === 0;
  $('problems').textContent = problems.join(' ');
}

// --- Remembering pasted links on this iPad only ---

function save() {
  try {
    const data = Object.fromEntries(fields.map((f) => [f, $(f).value]));
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
  } catch { /* storage unavailable: just don't remember */ }
}

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    fields.forEach((f) => { if (typeof data[f] === 'string') $(f).value = data[f]; });
  } catch { /* ignore */ }
}

function forget() {
  try { localStorage.removeItem(STORE_KEY); } catch { /* ignore */ }
  fields.forEach((f) => { $(f).value = ''; });
  build();
}

$('make').addEventListener('click', () => { save(); build(); });
$('forget').addEventListener('click', forget);

load();
build();
