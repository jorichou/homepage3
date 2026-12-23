import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from "astro";
import { getCollection } from "astro:content";
import { blogImage, sizes } from "../../ogp/images";
import { renderThumbnail } from "../../ogp/render";

export const getStaticPaths = (async () => {
    const posts = await getCollection("entries", ({ id, data }) =>
        id.startsWith("blog/") && !data.draft
    );
    const variants = Object.keys(sizes) as (keyof typeof sizes)[];
    return posts.flatMap((post) => variants.map((variant) => {
        const { url, width } = blogImage(post, variant);
        return {
            params: { image: url.slice("/ogp/".length, -4) },
            props: { width, title: post.data.title, category: post.data.tags[0] },
        };
    }));
}) satisfies GetStaticPaths;

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = async ({ props, site }) => {
    const png = await renderThumbnail(props.width, props.title, props.category, site!.hostname);
    return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
};
