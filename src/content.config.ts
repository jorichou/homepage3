import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const entries = defineCollection({
    loader: glob({ base: "./src/content", pattern: "{blog,research,works}/**/*.md" }),
    schema: z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        pubDate: z.coerce.date(),
        draft: z.boolean().default(false),
        image: z.object({
            url: z.string().min(1),
            alt: z.string().optional(),
            width: z.number().optional(),
            height: z.number().optional(),
        }).optional(),
    }),
});

export const collections = { entries };
