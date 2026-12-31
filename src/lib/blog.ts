import DOMPurify from 'dompurify';
import { siteContent } from '@/src/data/content';
import samplePosts from '@/src/data/posts.json';

/**
 * Blog articles come from WordPress through its public REST API, so an article
 * published there appears here without a deploy. Set the WordPress address in
 * src/data/content.ts. Until it is set, the articles in posts.json are shown.
 */

export interface Post {
  slug: string;
  title: string;
  category: string;
  /** For display, e.g. "April 8, 2026" */
  date: string;
  isoDate: string;
  readTime: string;
  excerpt: string;
  /** False if WordPress made the excerpt by cutting the article's own opening */
  hasOwnExcerpt: boolean;
  /** Sanitized HTML */
  html: string;
  image?: string;
  imageAlt: string;
}

export interface Category {
  id: number;
  name: string;
}

export interface PostPage {
  posts: Post[];
  hasMore: boolean;
}

const PAGE_SIZE = 13; // one featured article and four rows of three

const wordpressUrl = (import.meta.env.VITE_WORDPRESS_URL || siteContent.blog.wordpressUrl)
  .trim()
  .replace(/\/+$/, '');

function apiRoot(siteUrl: string) {
  const { hostname } = new URL(siteUrl);
  // Sites hosted on a free WordPress.com address use a shared API address.
  return hostname.endsWith('.wordpress.com')
    ? `https://public-api.wordpress.com/wp/v2/sites/${hostname}`
    : `${siteUrl}/wp-json/wp/v2`;
}

// Kept until the page is reloaded, so going back to the blog is instant.
const cache = new Map<string, Promise<{ data: any; totalPages: number }>>();

function request(path: string, params: Record<string, string>) {
  const url = `${apiRoot(wordpressUrl)}/${path}?${new URLSearchParams(params)}`;
  let result = cache.get(url);
  if (!result) {
    result = fetch(url, { signal: AbortSignal.timeout(15000) }).then(async (res) => {
      if (!res.ok) throw new Error(`WordPress answered ${res.status}`);
      return {
        data: await res.json(),
        totalPages: Number(res.headers.get('X-WP-TotalPages')) || 1,
      };
    });
    result.catch(() => cache.delete(url));
    cache.set(url, result);
  }
  return result;
}

const VIDEO_HOSTS = ['www.youtube.com', 'www.youtube-nocookie.com', 'player.vimeo.com'];

const purifier = DOMPurify(window);
purifier.addHook('uponSanitizeElement', (node, { tagName }) => {
  if (tagName !== 'iframe') return;
  const frame = node as HTMLIFrameElement;
  const src = frame.getAttribute('src') ?? '';
  if (!URL.canParse(src) || !VIDEO_HOSTS.includes(new URL(src).hostname)) frame.remove();
});

function sanitize(html: string) {
  return purifier.sanitize(html, {
    USE_PROFILES: { html: true },
    ADD_TAGS: ['iframe'],
    ADD_ATTR: ['allowfullscreen'],
    FORBID_TAGS: ['style', 'form'],
  });
}

/** WordPress sends titles and excerpts as HTML, with entities such as &#8217; */
function toText(html: string) {
  return (new DOMParser().parseFromString(html, 'text/html').body.textContent ?? '').trim();
}

function readTime(html: string) {
  const words = toText(html).split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}

function repeatsOpening(excerpt: string, html: string) {
  const plain = (text: string) => text.replace(/\s+/g, ' ').trim();
  return plain(toText(html)).startsWith(plain(excerpt.replace(/\[…\]$/, '')));
}

/**
 * The article page shows the featured image above the text, so it is dropped
 * from the text if the article also opens with it.
 */
function withoutOpeningImage(html: string, imageId: number) {
  const { body } = new DOMParser().parseFromString(html, 'text/html');
  const first = body.firstElementChild;
  // WordPress marks each image it inserts with its id. An image with a caption is kept.
  if (!first?.querySelector(`img.wp-image-${imageId}`) || toText(first.innerHTML)) return html;
  first.remove();
  return body.innerHTML;
}

function fromWordPress(item: any): Post {
  const media = item._embedded?.['wp:featuredmedia']?.[0];
  const terms = (item._embedded?.['wp:term'] ?? []).flat();
  const category = terms.find((term: any) => term.taxonomy === 'category');
  const image = media?.media_details?.sizes?.large?.source_url ?? media?.source_url;
  const content = image
    ? withoutOpeningImage(item.content.rendered, item.featured_media)
    : item.content.rendered;
  const title = toText(item.title.rendered);
  const excerpt = toText(item.excerpt.rendered);
  return {
    slug: item.slug,
    title,
    category: category ? toText(category.name) : 'Article',
    date: new Date(item.date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
    isoDate: item.date,
    readTime: readTime(content),
    excerpt: excerpt.replace(/ ?\[…\]$/, '…'),
    hasOwnExcerpt: !repeatsOpening(excerpt, content),
    html: sanitize(content),
    image,
    imageAlt: media?.alt_text || title,
  };
}

const samples: Post[] = samplePosts.map(({ content, ...post }) => ({
  ...post,
  isoDate: post.date,
  hasOwnExcerpt: true,
  html: content
    .split('\n\n')
    .map((para) => `<p>${para}</p>`)
    .join(''),
  imageAlt: post.title,
}));

const sampleCategories: Category[] = [...new Set(samples.map((post) => post.category))].map(
  (name, id) => ({ id, name }),
);

const postParams = {
  _embed: 'wp:featuredmedia,wp:term',
  _fields: 'slug,date,title,excerpt,content,featured_media,_links,_embedded',
};

export async function getPosts(page = 1, categoryId?: number): Promise<PostPage> {
  if (!wordpressUrl) {
    const name = sampleCategories.find((category) => category.id === categoryId)?.name;
    return {
      posts: name ? samples.filter((post) => post.category === name) : samples,
      hasMore: false,
    };
  }
  const { data, totalPages } = await request('posts', {
    ...postParams,
    per_page: String(PAGE_SIZE),
    page: String(page),
    ...(categoryId !== undefined && { categories: String(categoryId) }),
  });
  return { posts: data.map(fromWordPress), hasMore: page < totalPages };
}

export async function getPost(slug: string): Promise<Post | null> {
  if (!wordpressUrl) return samples.find((post) => post.slug === slug) ?? null;
  const { data } = await request('posts', { ...postParams, slug });
  return data[0] ? fromWordPress(data[0]) : null;
}

export async function getCategories(): Promise<Category[]> {
  if (!wordpressUrl) return sampleCategories;
  const { data } = await request('categories', {
    hide_empty: 'true',
    per_page: '20',
    orderby: 'count',
    order: 'desc',
    _fields: 'id,name',
  });
  return data.map((category: any) => ({ id: category.id, name: toText(category.name) }));
}
