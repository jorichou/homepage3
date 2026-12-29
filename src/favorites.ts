interface Favorite {
    title: string;
    category: string;
    credit: string;
    url: string;
    image?: string;
    linkLabel?: string;
    description: string;
}

// url に共有リンクをそのまま貼り付けます。リンクの表示名は linkLabel で変更できます。
// YouTube の動画は画像を自動設定します。image を指定するとその画像を優先します。
const items: Favorite[] = [
    {
        title: "五稜郭",
        category: "Travel",
        credit: "北海道函館市",
        url: "https://www.google.com/maps/search/?api=1&query=北海道函館市 五稜郭",
        image: "/images/favorite/260525110501733-960.webp",
        description: "五稜郭タワーの展望台から撮った一枚。上から眺めると、堀の輪郭がきれいな星形になっているのがわかります。",
    },
    {
        title: "完璧のペキ",
        category: "Music",
        credit: "ビッケブランカ",
        url: "https://www.youtube.com/watch?v=51DrN3ET6x8",
        description: "ビッケブランカの「完璧のペキ」。英語タイトルは「Kan Peki No Peki」です。",
    },
    {
        title: "勇者",
        category: "Music",
        credit: "YOASOBI",
        url: "https://www.youtube.com/watch?v=OIBODIPC_8Y",
        description: "テレビアニメ『葬送のフリーレン』のオープニングテーマ。旅を終えたあとの物語を歌った一曲です。",
    },
    {
        title: "のスたOSAKA",
        category: "Food",
        credit: "大阪府大阪市",
        url: "https://tabelog.com/osaka/A2701/A270202/27059770/",
        image: "/images/favorite/260614194404856-960.webp",
        description: "大阪・難波千日前で食べたラーメン。写真はのスたOSAKAを訪れたときの一杯です。",
        linkLabel: "食べログで見る"
    },
    {
        title: "導火",
        category: "Music",
        credit: "月詠み",
        url: "https://www.youtube.com/watch?v=2vkgqu3-_Pk",
        description: "音楽と物語を組み合わせたプロジェクト、月詠みの「導火」。リンク先でミュージックビデオを見られます。",
    },
    {
        title: "どんなときも。",
        category: "Music",
        credit: "槇原敬之",
        url: "https://www.youtube.com/watch?v=b88pxLpMZKk",
        description: "1991年にリリースされた槇原敬之の3枚目のシングル。公式ミュージックビデオを紹介します。",
    },
    {
        title: "友愛亭",
        category: "Food",
        credit: "大阪府大阪市",
        url: "https://tabelog.com/osaka/A2701/A270202/27079226/",
        image: "/images/favorite/261004150317512-960.webp",
        description: "大阪のラーメン店、友愛亭で撮った一枚。この日は期間限定のメニューを選びました。",
        linkLabel: "食べログで見る"
    },
    {
        title: "アゲハ蝶",
        category: "Music",
        credit: "ポルノグラフィティ",
        url: "https://www.youtube.com/watch?v=swxob0SJyHg",
        description: "ポルノグラフィティの「アゲハ蝶」。ラテン調のリズムに乗せて、旅人との出会いを描いた曲です。",
    },
    {
        title: "ひまわりの約束",
        category: "Music",
        credit: "秦 基博",
        url: "https://www.youtube.com/watch?v=rKsQ-3N-Bks",
        description: "映画『STAND BY ME ドラえもん』の主題歌として書き下ろされた、秦 基博の一曲です。",
    },
];

export const favorites = items.map(({ url, image, linkLabel, ...item }) => {
    const { hostname, pathname, searchParams, protocol } = new URL(url);
    if (protocol !== "https:" && protocol !== "http:") {
        throw new Error(`Favorite「${item.title}」のURLは http または https で指定してください。`);
    }

    const host = hostname.replace(/^www\./, "");
    const youtube = host === "youtu.be" || host === "youtube.com" || host.endsWith(".youtube.com");
    const maps = host === "maps.app.goo.gl" || host === "maps.google.com" ||
        (host === "google.com" && pathname.startsWith("/maps"));

    if (youtube && !image) {
        const id = host === "youtu.be" ? pathname.split("/")[1]
            : pathname === "/watch" ? searchParams.get("v")
            : pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1];
        if (id && /^[\w-]{11}$/.test(id)) {
            image = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
        }
    }

    return {
        ...item,
        url,
        image,
        linkLabel: linkLabel ?? (youtube ? "YouTubeで見る" : maps ? "Google マップで見る" : "リンク先を見る"),
    };
});
