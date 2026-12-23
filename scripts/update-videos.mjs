// Pulls the latest uploads from the LufSec YouTube feed into src/data/videos.json.
// Run by .github/workflows/update-videos.yml. Shorts are skipped.
// Existing entries keep their manual flags (podcast, episode).
import { readFile, writeFile } from 'node:fs/promises';

const CHANNEL = 'UCzHXTdESUrgGXit_pLVOcrA';
const FILE = new URL('../src/data/videos.json', import.meta.url);

const decode = (s) =>
  s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();

async function fetchFeed() {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL}`);
      if (res.ok) return await res.text();
      console.log(`Feed returned ${res.status}, retrying`);
    } catch (e) {
      console.log(`Feed error: ${e.message}, retrying`);
    }
    await new Promise((r) => setTimeout(r, 5000));
  }
  return null;
}

// If YouTube is unreachable, keep the saved videos and still sync the blog posts below.
const xml = (await fetchFeed()) ?? '';
if (!xml) console.log('Could not reach the YouTube feed. Leaving videos.json unchanged.');

const saved = JSON.parse(await readFile(FILE, 'utf8'));
const byId = new Map(saved.map((v) => [v.id, v]));
let added = 0;

for (const entry of xml.split('<entry>').slice(1)) {
  const id = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
  const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1];
  const published = entry.match(/<published>([^<]+)<\/published>/)?.[1];
  if (!id || !title || !published || /\/shorts\//.test(entry)) continue;
  const description = decode(entry.match(/<media:description>([\s\S]*?)<\/media:description>/)?.[1] ?? '');
  const current = byId.get(id);
  const next = { ...current, id, title: decode(title), published: published.replace(/\+00:00$/, 'Z') };
  if (!current) {
    added++;
    if (/inside cyber minds/i.test(description)) next.podcast = true;
  }
  byId.set(id, next);
}

const videos = [...byId.values()].sort((a, b) => b.published.localeCompare(a.published));
const out = '[\n' + videos.map((v) => '  ' + JSON.stringify(v)).join(',\n') + '\n]\n';
if (out === (await readFile(FILE, 'utf8'))) {
  console.log('No changes.');
} else {
  await writeFile(FILE, out);
  console.log(`Updated videos.json (${added} new).`);
}

// Also save the newest blog posts, so a new post on blog.lufsec.com changes a file,
// gets committed, and makes Cloudflare Pages rebuild the home page.
const POSTS_FILE = new URL('../src/data/posts.json', import.meta.url);
let rss = null;
try {
  const res = await fetch('https://blog.lufsec.com/rss.xml');
  if (res.ok) rss = await res.text();
} catch (e) {
  console.log(`Blog feed error: ${e.message}`);
}
if (!rss) {
  console.log('Could not reach the blog feed. Leaving posts.json unchanged.');
} else {
  const posts = rss
    .split('<item>')
    .slice(1, 4)
    .map((item) => ({
      title: decode(item.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ''),
      link: decode(item.match(/<link>([\s\S]*?)<\/link>/)?.[1] ?? ''),
      date: item.match(/<pubDate>([^<]+)<\/pubDate>/)?.[1] ?? '',
      description: decode(item.match(/<description>([\s\S]*?)<\/description>/)?.[1] ?? ''),
    }))
    .filter((p) => p.title && p.link);
  const postsOut = JSON.stringify(posts, null, 2) + '\n';
  const before = await readFile(POSTS_FILE, 'utf8').catch(() => '');
  if (posts.length && postsOut !== before) {
    await writeFile(POSTS_FILE, postsOut);
    console.log('Updated posts.json.');
  }
}
