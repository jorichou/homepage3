import { resolve } from "node:path";
import sharp from "sharp";
import { siteName } from "../site";

const fontfile = resolve("src/ogp/NotoSansJP-Variable.ttf");
const icons = {
    trophy: "M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 3v5m-5 1h10",
    research: "M16 16l6 6M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM6 12v-2m4 2V6m4 6V8",
    code: "m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18",
    coffee: "M3 10h14v5q0 6-6 6H9q-6 0-6-6Zm14 1h2a3 3 0 0 1 0 6h-2M6 3v3m4-3v3m4-3v3",
    pen: "M3 21l1-6L17 2l5 5L9 20Zm11-16 5 5",
};

function icon(category: string) {
    switch (category.toLowerCase()) {
        case "atcoder":
        case "competition": return icons.trophy;
        case "research": return icons.research;
        case "programming": return icons.code;
        case "life": return icons.coffee;
        default: return icons.pen;
    }
}

function text(value: string, size: number, color = "#1A1A1A", weight = "Bold", width?: number) {
    const escaped = value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
    return sharp({ text: {
        text: `<span foreground="${color}">${escaped}</span>`,
        font: `Noto Sans JP ${weight} ${size}`,
        fontfile, width, rgba: true, align: "centre", wrap: "word-char",
    } });
}

async function titleImage(title: string, width: number) {
    const value = title.trim().replace(/^(【[^】]+】)\s*(?=\S)/u, "$1\n") || "Blog";
    const segments = new Intl.Segmenter("ja", { granularity: "grapheme" });
    const chars = Array.from(segments.segment(value), ({ segment }) => segment);
    for (const size of [59, 54, 48, 42, 36, 32]) {
        const limit = Math.floor(width / size) * 4;
        const label = chars.length > limit ? chars.slice(0, limit).join("") + "…" : value;
        const image = await text(label, size, "#1A1A1A", "Medium", width)
            .png().toBuffer({ resolveWithObject: true });
        if (image.info.height <= 236 && image.info.width <= width && (chars.length <= limit || size === 32)) return image;
        if (size === 32) return sharp(image.data).resize(width, 236, { fit: "inside" })
            .png().toBuffer({ resolveWithObject: true });
    }
    throw new Error("Unable to render title");
}

export async function renderThumbnail(width: number, title: string, tag: string | undefined, host: string) {
    const category = tag?.trim() || "Blog";
    const [heading, badge, logo, name, domain] = await Promise.all([
        titleImage(title, Math.min(630, width - 48)),
        text(category, 32, "#FFFFFF").resize(430, 39, { fit: "inside", withoutEnlargement: true })
            .png().toBuffer({ resolveWithObject: true }),
        sharp("public/logo_circle.svg").resize(56).png().toBuffer(),
        text(siteName, 34).png().toBuffer({ resolveWithObject: true }),
        text(host, 28, "#6E6E6E", "Regular").png().toBuffer({ resolveWithObject: true }),
    ]);
    const center = (w: number) => Math.round((width - w) / 2);
    const badgeWidth = Math.max(247, badge.info.width + 110);
    const iconLeft = center(badge.info.width + 54);
    const signature = center(56 + 17 + name.info.width + 19 + domain.info.width);
    const frame = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="630">
        <rect width="100%" height="100%" fill="#F7F7F7"/>
        <rect x="${center(badgeWidth)}" y="71" width="${badgeWidth}" height="59" rx="29.5" fill="#E86B79"/>
        <path transform="translate(${iconLeft} 81) scale(1.667)" d="${icon(category)}" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`);
    function place(image: typeof heading, left: number, y: number) {
        return { input: image.data, left, top: Math.round(y - image.info.height / 2) };
    }
    return sharp(frame).composite([
        place(badge, iconLeft + 54, 101),
        place(heading, center(heading.info.width), 315),
        { input: logo, left: signature, top: 519 },
        place(name, signature + 73, 549),
        place(domain, signature + 92 + name.info.width, 549),
    ]).png().toBuffer();
}
