import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const workLink = z.object({
    url: z.union([z.string(), z.array(z.string())]),
    label: z.union([z.string(), z.array(z.string())]),
});

const entries = defineCollection({
    loader: glob({
        base: "./src/content",
        pattern: "{blog,research,works}/**/*.{md,mdx}",
    }),
    schema: z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        pubDate: z.coerce.date(),
        tags: z.array(z.string()).default([]),
        workDate: z.coerce.date().optional(),
        type: z.string().optional(),
        role: z.string().optional(),
        link: workLink.optional(),
        source: workLink.optional(),
        draft: z.boolean().default(false),
        image: z
            .object({
                url: z.string().trim(),
                alt: z.string().optional(),
                width: z.number().optional(),
                height: z.number().optional(),
            })
            .nullish()
            .transform((image) => (image?.url ? image : undefined)),
    }),
});

export const collections = { entries };
