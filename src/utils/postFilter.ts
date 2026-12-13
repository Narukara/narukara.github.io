import type { CollectionEntry } from "astro:content";

// Drafts and scheduled posts are previewable in dev, never in feeds.
export function published({ data }: CollectionEntry<"posts">) {
  return !data.draft && data.pubDatetime.getTime() <= Date.now();
}

export function postFilter(post: CollectionEntry<"posts">) {
  return import.meta.env.DEV || published(post);
}
