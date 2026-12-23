import type { CollectionEntry } from "astro:content";

export const sizes = {
    wide: { width: 1200, height: 630 },
    landscape: { width: 840, height: 630 },
    square: { width: 630, height: 630 },
};

export function blogImage(post: CollectionEntry<"entries">, variant: keyof typeof sizes) {
    const slug = post.id.slice("blog/".length);
    return {
        url: `/ogp/${slug}/${variant}.png`,
        alt: post.data.title,
        ...sizes[variant],
    };
}
