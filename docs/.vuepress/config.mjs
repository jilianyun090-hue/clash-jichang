import { defineUserConfig } from "vuepress";
import { viteBundler } from "@vuepress/bundler-vite";
import theme from "./theme.mjs";

export default defineUserConfig({
    base: "/",
    lang: "zh-CN",
    // 使用简洁品牌名作为全站标题后缀，避免所有内页（如小火箭、海外网站、AI教程）被追加冗长关键词堆砌后缀导致标题截断和相关性稀释
    title: "道一博客",
    description: "道一博客整理2026机场推荐、稳定与便宜机场测评对比、IPLC/IEPL专线分析、Clash与Shadowrocket小火箭配置、美区Apple ID共享及ChatGPT/Claude等AI使用指南。",
    head: [
        ["link", { rel: "icon", href: "/favicon.png" }],
        // 面向 AI/LLM 的内容索引声明，提升生成式检索可发现性
        ["link", { rel: "alternate", type: "text/plain", title: "llms.txt", href: "/llms.txt" }],
        ["meta", { name: "keywords", content: "机场推荐,机场测评,稳定机场,便宜机场,性价比机场,梯子推荐,VPN推荐,Clash配置,Shadowrocket,小火箭共享账号,IPLC机场,IEPL机场,Hysteria2,国外网站推荐,ChatGPT教程" }],
        // Umami 实时统计
        // 脚本从 cloud.umami.is 直接加载（翻墙用户本身开代理可正常访问）
        // data-host-url 指向同域代理，让 /api/send 上报走代理，绕过部分地区屏蔽
        // data-exclude-search: 排除搜索引擎爬虫（Bing, Google, Baidu 等）
        ["script", { defer: true, "data-website-id": "8f79ee64-6e73-47d2-b7f6-25cbe82aae0f", "data-host-url": "https://clash-jichang.com/umami", "data-exclude-search": "true", src: "https://cloud.umami.is/script.js" }],
        // Bing site verification
        ["meta", { name: "msvalidate.01", content: "35CCAB205AEAD2FDC8BEB03EB1519F89" }],
        // Google site verification
        ["meta", { name: "google-site-verification", content: "i49oHfS9JgaALfrt4GdHxUT4_XE0tAIKXPuSJNdp9F8" }],
        // 单语言站点声明；不为所有内页指定首页作为 alternate
        ["meta", { name: "content-language", content: "zh-CN" }],
        // GEO 地理定位标记
        ["meta", { name: "geo.region", content: "CN" }],
        ["meta", { name: "geo.placename", content: "中国" }],
        // GEO / LLM AI 搜索引擎结构化数据图谱 JSON-LD Graph
        [
            "script",
            { type: "application/ld+json" },
            JSON.stringify({
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "WebSite",
                        "@id": "https://clash-jichang.com/#website",
                        "url": "https://clash-jichang.com/",
                        "name": "道一博客",
                        "alternateName": "clash-jichang.com",
                        "description": "道一博客整理机场推荐、机场观察、价格与线路对比、小火箭与Clash客户端配置、海外网站导航及AI使用指南；明确区分服务商公开信息与本站验证范围。",
                        "inLanguage": "zh-CN",
                        "publisher": {
                            "@id": "https://clash-jichang.com/#organization"
                        }
                    },
                    {
                        "@type": "Organization",
                        "@id": "https://clash-jichang.com/#organization",
                        "name": "道一博客",
                        "url": "https://clash-jichang.com/about",
                        "logo": {
                            "@type": "ImageObject",
                            "url": "https://clash-jichang.com/globe.png",
                            "width": 320,
                            "height": 320
                        },
                        "sameAs": [
                            "https://t.me/JLYjichang"
                        ],
                        "areaServed": [
                            { "@type": "Country", "name": "China" },
                            { "@type": "Place", "name": "Hong Kong" },
                            { "@type": "Place", "name": "Taiwan" },
                            { "@type": "Place", "name": "Macau" }
                        ],
                        "knowsAbout": [
                            "机场推荐与测评",
                            "IPLC与IEPL专线",
                            "Clash Verge Rev与mihomo配置",
                            "Shadowrocket小火箭与美区Apple ID",
                            "Hysteria2与AnyTLS代理协议",
                            "海外网站与流媒体解锁",
                            "ChatGPT与Claude等AI工具使用",
                            "流媒体与AI账号合租"
                        ]
                    }
                ]
            })
        ],
    ],
    // 自动生成的聚合页、内部监控页与重复门页：noindex,follow。sitemap 插件会跳过带 noindex 的页面。
    extendsPage: (page) => {
        const p = page.path.replace(/\.html$/, "").replace(/\/$/, "") || "/";
        const lowValue =
            /^\/(tag|category|article|timeline|star|monitoring)(\/|$)/.test(p) ||
            p === "/stats" ||
            p === "/links" ||
            p === "/404" ||
            // 历史重复/内耗门页：保留可访问以防 404，但退出索引并通过 canonical 将权重集中到对应主页面
            [
                "/proxy/tizi-tuijian-2026",
                "/airport/zhuanxian-jichang-tuijian-2026",
                "/proxy/airport-keyword-guide-2026",
                "/proxy/cost-effective-airport-guide",
                "/proxy/vpn-guide",
            ].includes(p);
        if (lowValue) {
            const hasRobots = (page.frontmatter.head || []).some(
                (item) => item?.[0] === "meta" && item?.[1]?.name === "robots"
            );
            if (!hasRobots) {
                page.frontmatter.head = [
                    ...(page.frontmatter.head || []),
                    ["meta", { name: "robots", content: "noindex,follow" }],
                ];
            }
        }
    },
    theme,
    bundler: viteBundler(),
});
