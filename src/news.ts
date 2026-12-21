interface News {
    date: string;
    tag: string;
    title: string | (string | { text: string; href: string })[];
}

export const news: News[] = [
    {
        date: "2026-09-17",
        tag: "Website",
        title: [
            { text: "ホームページ", href: "https://homepage2.ryo-suke.org" },
            "をリニューアルしました。",
        ],
    },
    {
        date: "2026-09-08",
        tag: "Competition",
        title: [
            { text: "【AtCoder参加記】", href: "https://ryo-suke.org" },
            "を書き始めました。"
        ],
    },
    {
        date: "2026-05-23",
        tag: "Research",
        title: [
            { text: "情報知識学会年次大会", href: "https://www.jsik.jp/?2026program" },
            "で研究発表を行いました。",
        ],
    },
    {
        date: "2026-04-03",
        tag: "Website",
        title: [
            {
                text: "初めてのホームページ", href: "https://homepage1.ryo-suke.org" },   
            "を公開しました。",
         ]
    },
];
