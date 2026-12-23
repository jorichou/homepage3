import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { blogImage } from "../ogp/images";
import { defaultImage, rssPath, siteName } from "../site";

export const GET: APIRoute = async ({ site }) => {
    if (!site) throw new Error("RSS requires Astro's site URL");
    const entries = await getCollection("entries", ({ data }) => !data.draft);
    return rss({
        title: siteName,
        description: "Portfolio for Ryosuke",
        site,
        xmlns: {
            media: "http://search.yahoo.com/mrss/",
            atom: "http://www.w3.org/2005/Atom",
        },
        customData: `
            <language>ja-jp</language>
            <atom:link href="${new URL(rssPath, site)}" rel="self" type="application/rss+xml" />
            <image><url>${new URL("/rss-icon.png", site)}</url><title>${siteName}</title>
            <link>${site.href}</link><width>64</width><height>64</height></image>`,
        items: entries
            .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime())
            .map((entry) => {
                const { id, data } = entry;
                const link = new URL(`/${id}/`, site);
                const thumbnail = id.startsWith("blog/")
                    ? blogImage(entry, "square")
                    : (data.image ?? defaultImage);
                const image = new URL(thumbnail.url, link);
                return {
                    title: data.title,
                    description: data.description,
                    pubDate: data.pubDate,
                    link: link.href,
                    customData: `<media:thumbnail url="${image.href.replaceAll("&", "&amp;")}" />`,
                };
            }),
    });
};
