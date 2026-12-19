import type { ArticleData } from "@/lib/config";
import manifest from "@/lib/seeds/article-images.json";

// Generated article images (scripts/generate-article-images.ts writes the
// files to public/article-images/ and records them in article-images.json).
// Kept as data, not code, so the daily GitHub Action can add images without
// touching article modules. An image set directly on an article wins.

export interface ArticleImageEntry {
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  model?: string;
  generatedAt?: string;
}

export const ARTICLE_IMAGES = manifest as Record<string, ArticleImageEntry>;

// Articles first published on/after this date must ship with an image -
// enforced at build time by scripts/check-article-images.ts.
export const IMAGE_REQUIRED_FROM = "2026-11-16";

// Articles explicitly allowed to go live before their image exists (e.g. the
// image API was unavailable). The build warns instead of failing for these;
// remove a slug once its image is generated.
export const IMAGE_PENDING: readonly string[] = [
  "how-to-cancel-a-home-warranty", // OpenAI credits ran out on 2026-12-10
  "home-warranty-customer-service", // OpenAI credits still exhausted on 2026-12-14
  "does-a-home-warranty-cover-plumbing", // OpenAI credits still exhausted on 2026-12-17
];

export function applyArticleImages(articles: ArticleData[]): ArticleData[] {
  return articles.map((a) => {
    const entry = ARTICLE_IMAGES[a.slug];
    if (a.image || !entry) return a;
    return { ...a, image: entry.image, imageAlt: a.imageAlt ?? entry.imageAlt };
  });
}

export function articleImageSize(slug: string): { width: number; height: number } {
  const entry = ARTICLE_IMAGES[slug];
  return { width: entry?.width ?? 1536, height: entry?.height ?? 864 };
}
