// Build-time feeds: latest YouTube videos and blog posts.
// Each deploy pulls fresh data; if a feed can't be reached, a saved list is used.
import fallbackVideos from '../data/videos.json';
import fallbackPosts from '../data/posts.json';
import { YOUTUBE, BLOG_URL } from '../site';

export type Video = { id: string; title: string; published: string; podcast?: boolean; episode?: string };
export type Post = { title: string; link: string; date: string; description: string };

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();

async function fetchText(url: string, ms = 8000): Promise<string | null> {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), ms);
    const res = await fetch(url, { signal: ctrl.signal });
    clearTimeout(t);
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}

let videoCache: Video[] | null = null;
export async function getVideos(): Promise<Video[]> {
  if (videoCache) return videoCache;
  const xml = await fetchText(`https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE.channelId}`);
  let videos: Video[] = [];
  if (xml) {
    for (const entry of xml.split('<entry>').slice(1)) {
      const id = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
      const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1];
      const published = entry.match(/<published>([^<]+)<\/published>/)?.[1];
      const isShort = /\/shorts\//.test(entry);
      if (id && title && published && !isShort) videos.push({ id, title: decode(title), published });
    }
  }
  // Merge with the saved list so the podcast page has a full back catalog.
  // Podcast flags from the saved list apply even when the feed supplies the video.
  const saved = new Map((fallbackVideos as Video[]).map((v) => [v.id, v]));
  videos = videos.map((v) => {
    const s = saved.get(v.id);
    return s ? { ...v, podcast: s.podcast, episode: s.episode } : v;
  });
  const seen = new Set(videos.map((v) => v.id));
  for (const v of saved.values()) if (!seen.has(v.id)) videos.push(v);
  videos.sort((a, b) => b.published.localeCompare(a.published));
  videoCache = videos;
  return videos;
}

// An episode either says so in its title or is flagged `podcast: true` in src/data/videos.json.
export const isPodcast = (v: Video) => v.podcast === true || /inside cyber minds/i.test(v.title);

export async function getPosts(limit = 3): Promise<Post[]> {
  const xml = await fetchText(`${BLOG_URL}/rss.xml`);
  if (!xml) return (fallbackPosts as Post[]).slice(0, limit);
  return xml
    .split('<item>')
    .slice(1, limit + 1)
    .map((item) => ({
      title: decode(item.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? ''),
      link: decode(item.match(/<link>([\s\S]*?)<\/link>/)?.[1] ?? BLOG_URL),
      date: item.match(/<pubDate>([^<]+)<\/pubDate>/)?.[1] ?? '',
      description: decode(item.match(/<description>([\s\S]*?)<\/description>/)?.[1] ?? ''),
    }))
    .filter((p) => p.title);
}

export const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const watch = (id: string) => `https://www.youtube.com/watch?v=${id}`;
export const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
