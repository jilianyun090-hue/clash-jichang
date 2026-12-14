import { readFileSync } from "node:fs";
import { hopeTheme } from "vuepress-theme-hope";

export default hopeTheme({
    hostname: "https://clash-jichang.com",

    // 顶部品牌名称；保留站点 title 作为 SEO 页面标题后缀。
    navbarTitle: "道一博客",

    // 博客自动生成页面标题配置（解决 Bing 标题太短的 SEO 警告）
    locales: {
        "/": {
            toc: true,
            // 自动生成的聚合页只用于站内浏览，不参与索引（见 customHead 中的 noindex），标题保持简短
            blogLocales: {
                article: "全部文章",
                articleList: "文章列表",
                category: "分类",
                categoryList: "全部分类",
                tag: "标签",
                tagList: "全部标签",
                timeline: "时间轴",
                timelineList: "文章时间轴",
                star: "精选文章",
                slides: "幻灯片",
                encrypt: "加密内容",
            },
        },
    },

    // 主题色：深蓝色
    themeColor: "#1565c0",

    // 面包屑导航
    breadcrumb: true,
    breadcrumbIcon: true,

    // 网站 Logo
    logo: "/globe.png",
    logoAlt: "道一博客",
    
    docsDir: "docs",

    footer: '<a href="/airport/">机场推荐</a> · <a href="/airport/compare">机场对比</a> · <a href="/airport/best-value">性价比机场</a> · <a href="/airport/coupons">优惠码</a> · <a href="/airport/brands">机场库</a> · <a href="/airport/paolu">跑路预警</a> · <a href="/ai/">AI指南</a> · <a href="/proxy/">知识库</a> · <a href="/faq/">常见问题</a><br/><a href="/about">关于与评测方法</a> · <a href="/disclosure">推广披露</a> · <a href="/privacy">隐私政策</a> · <a href="/terms">使用条款</a><br/>本站已转为静态归档 · 最新内容见道一博客（daoyiblog.com）与 Clash机场导航（clash-jichang.org）',
    displayFooter: true,
    copyright: "© 2026 clash-jichang.com",

    // 顶部导航：机场、梯子/VPN、AI、知识库、账号五条主路径（仅调整显示名与分组，不改链接）。
    navbar: [
        { text: "首页", link: "/" },
        {
            text: "机场推荐",
            children: [
                { text: "机场推荐总览", link: "/airport/" },
                { text: "稳定机场推荐", link: "/airport/best-airport-2026" },
                { text: "性价比机场", link: "/airport/best-value" },
                { text: "便宜机场", link: "/airport/cheap-airport" },
                { text: "机场对比", link: "/airport/compare" },
                { text: "机场优惠码", link: "/airport/coupons" },
                { text: "机场库", link: "/airport/brands" },
                { text: "机场测评合集", link: "/airport/reviews" },
                { text: "跑路预警", link: "/airport/paolu" },
                { text: "机场观察与状态核对", link: "/airport/observation" },
            ],
        },
        {
            text: "梯子 · VPN",
            children: [
                { text: "梯子推荐指南", link: "/proxy/tizi-guide-2026" },
                { text: "VPN 推荐指南", link: "/proxy/vpn-tuijian-2026" },
                { text: "免费 VPN 真相", link: "/proxy/mianfei-vpn-guide-2026" },
                { text: "线路类型科普", link: "/proxy/line-type-guide" },
            ],
        },
        { text: "AI使用指南", link: "/ai/" },
        { text: "知识库", link: "/proxy/" },
        { text: "账号与合租", link: "/account/" },
        { text: "常见问题", link: "/faq/" },
        {
            text: "更多",
            children: [
                { text: "客户端下载", link: "/airport/software" },
                { text: "关于与评测方法", link: "/about" },
                { text: "标签", link: "/tag/" },
                { text: "统计", link: "/stats" },
            ],
        },
        {
            text: "TG",
            ariaLabel: "Telegram 频道",
            icon: "/tg-plane.svg",
            link: "https://t.me/JIAN6688"
        }
    ],

    // 侧边栏 (移除小图标, 以纯净大方的文字目录为主)
    sidebar: {
        "/account/": [
            {
                text: "账号与合租中心",
                children: [
                    { text: "账号合租总览", link: "" },
                    { text: "流媒体与 AI 合租平台", link: "platforms" },
                    { text: "2026 奈飞(Netflix)账号合租与防封指南", link: "netflix-hezu-guide" },
                    { text: "合租价格行情与省钱攻略", link: "price" },
                    { text: "合租价格监控工具", link: "/tools/" },
                    { text: "账号合租防骗与避坑指南", link: "how-to-share" },
                ],
            },
            {
                text: "平台优惠与独立评测",
                collapsible: true,
                children: [
                    { text: "银河录像局优惠码与评测", link: "yinheluxiangju" },
                    { text: "账号星球优惠码与评测", link: "zhanghaoxingqiu" },
                ],
            },
        ],
        "/airport/": [
            {
                text: "机场推荐与选型",
                children: [
                    { text: "机场推荐总览", link: "" },
                    { text: "机场观察与状态核对", link: "observation" },
                    { text: "稳定机场选择参考", link: "best-airport-2026" },
                    { text: "性价比机场排行（按价格）", link: "best-value" },
                    { text: "机场对比表", link: "compare" },
                    { text: "机场优惠码", link: "coupons" },
                    { text: "机场库（全部评测索引）", link: "brands" },
                    { text: "便宜机场推荐（学生党）", link: "cheap-airport" },
                    { text: "一元机场与真实成本计算", link: "one-yuan-airport-cost-2026" },
                    { text: "按场景选择机场", link: "scenario-airport-ranking-2026" },
                    { text: "科学上网机场避坑指南", link: "choose-guide" },
                    { text: "Clash 机场购买前核查", link: "clash-airport-purchase-checklist" },
                    { text: "机场测评合集", link: "reviews" },
                    { text: "⚠️ 跑路风险与预警", link: "paolu" },
                ],
            },
            {
                text: "线路与机场专项",
                collapsible: true,
                children: [
                    { text: "专线机场对比（IEPL/IPLC）", link: "iepl-iplc" },
                    { text: "机场订阅导入与更新", link: "subscription-guide" },
                ],
            },
            {
                text: "订阅与客户端配置",
                collapsible: true,
                children: [
                    { text: "全平台客户端下载汇总指南", link: "software" },
                    { text: "Windows 端 Clash Verge 教程", link: "client-windows" },
                    { text: "Android 端 Clash Meta 教程", link: "client-android" },
                    { text: "iOS 苹果小火箭 Shadowrocket 教程", link: "client-ios" },
                    { text: "免费美区 Apple ID / 小火箭账号共享", link: "apple-id-shared" },
                ],
            },
        ],
        "/ai/": [
            {
                text: "AI 工具与平台",
                children: [
                    { text: "AI使用指南首页", link: "" },
                    { text: "ChatGPT/Claude 封号降智排查", link: "chatgpt-claude-ip-risk-guide" },
                    { text: "ChatGPT国内注册与使用", link: "chatgpt" },
                    { text: "Claude国内注册与使用教程", link: "claude-guide" },
                    { text: "Google Gemini使用指南", link: "gemini" },
                    { text: "Grok AI注册与访问教程", link: "grok-guide" },
                ],
            },
            {
                text: "AI创作与开发",
                collapsible: true,
                children: [
                    { text: "Midjourney AI绘画教程", link: "midjourney-guide" },
                    { text: "Cursor AI编辑器教程", link: "cursor-guide" },
                    { text: "OpenClaw聚合AI教程", link: "openclaw-guide" },
                ],
            },
            {
                text: "AI中转站与模型评测",
                collapsible: true,
                children: [
                    { text: "AI中转站总览与选型指南", link: "ai-relay-stations-2026" },
                    { text: "黑喵中转站评测（国内模型）", link: "heimao-ai-review" },
                    { text: "快AI模型评测（多供应商）", link: "kuai-ai-review" },
                    { text: "科技狐模型评测（倍率与生图）", link: "keji-hu-review" },
                    { text: "犀速AI评测（国内直用Codex/Gemini）", link: "xisu-ai-review" },
                ],
            },
        ],
        "/proxy/": [
            {
                text: "入门与选购",
                collapsible: true,
                children: [
                    { text: "科学上网知识库首页", link: "" },
                    { text: "什么是翻墙？Clash教程", link: "fanqiang-guide" },
                    { text: "2026年VPN推荐完整指南", link: "vpn-tuijian-2026" },
                    { text: "2026年梯子推荐与选购", link: "tizi-guide-2026" },
                    { text: "免费VPN真相揭秘", link: "mianfei-vpn-guide-2026" },
                    { text: "Proton、Nord 与 Urban VPN 对比", link: "proton-nord-urban-vpn-guide" },
                    { text: "免费机场与 GitHub 节点核查", link: "free-airport-github-guide" },
                ],
            },
            {
                text: "线路、协议与性能",
                collapsible: true,
                children: [
                    { text: "什么是IEPL/IPLC专线", link: "line-type-guide" },
                    { text: "三网宽带翻墙速度差异", link: "isp-speed-differences" },
                    { text: "SSR与Trojan协议性能对比", link: "protocol-comparison" },
                    { text: "Hysteria2最快协议详解", link: "hysteria-guide" },
                    { text: "AnyTLS新协议原理与配置", link: "anytls-guide" },
                    { text: "sing-box 与 VLESS Reality 入门", link: "sing-box-vless-reality-guide" },
                    { text: "机场流媒体解锁原理解析", link: "streaming-unlock-guide" },
                ],
            },
            {
                text: "客户端、订阅与工具",
                collapsible: true,
                children: [
                    { text: "VPN下载与客户端安装", link: "vpn-download-guide-2026" },
                    { text: "Windows VPN、Radmin 与 FortiClient", link: "windows-vpn-connection-types" },
                    { text: "科学上网代理客户端下载", link: "clients" },
                    { text: "Shadowrocket小火箭完整教程", link: "shadowrocket-guide-2026" },
                    { text: "暗影火箭/小火箭官网下载与共享账号", link: "shadowrocket-official-download" },
                    { text: "Shadowrocket Windows电脑版与Shadowsocks指南", link: "shadowrocket-windows" },
                    { text: "小火箭共享账号网站与免费Apple ID获取", link: "xiaohuojian-gongxiang-zhanghao" },
                    { text: "机场自研与开源软件选择", link: "custom-client-guide" },
                    { text: "路由器科学上网配置教程", link: "router-vpn-guide" },
                    { text: "美区Apple ID注册教程", link: "apple-id-guide" },
                    { text: "电报(Telegram)注册教程", link: "telegram-guide" },
                    { text: "电报(Telegram)机器人推荐", link: "telegram-bot" },
                ],
            },
            {
                text: "故障排查与行业动态",
                collapsible: true,
                children: [
                    { text: "GFW RST 定向阻断实测与排查", link: "gfw-rst-targeted-blocking-2026" },
                    { text: "极搜(Jisou)关停公告与替代方案", link: "jisou-telegram-shutdown-2026" },
                    { text: "备用机场与双订阅策略", link: "backup-airport-guide" },
                    { text: "Clash Verge Rev TUN 与 DNS 排障", link: "clash-verge-dns-tun-troubleshooting" },
                    { text: "翻墙后必逛境外网站", link: "after-fanqiang-guide" },
                    { text: "有哪些国外网站被墙", link: "gfw-websites" },
                    { text: "国内中转拔线专线枯竭", link: "relay-crackdown-2026" },
                    { text: "中转机场的稳定替代方案", link: "relay-darkest-hour" },
                    { text: "快连VPN停运与替代推荐", link: "letsvpn-shutdown" },
                    { text: "10月 Clash Verge 与 mihomo 更新", link: "clash-verge-mihomo-october-2026" },
                ],
            },
        ],
        "/tools/": false,
        // 博客自动生成页面，不需要侧边栏
        "/tag/": false,
        "/category/": false,
        "/article/": false,
        "/star/": false,
        "/timeline/": false,
        "/links": false,
        "/stats": false,
        "/disclosure": false,
        "/privacy": false,
        "/terms": false,
        "/about": false,
        "/about/": false,
    },



    // 关闭不必要的图标插件
    plugins: {
        blog: true,
        sitemap: {
            changefreq: "weekly",
            lastmod: true,
            hostname: "https://clash-jichang.com",
        },
        seo: {
            customHead: (head, page, app) => {
                const upsertMeta = (attrs, content) => {
                    const key = attrs.name ? 'name' : 'property';
                    const index = head.findIndex(item => item[0] === 'meta' && item[1][key] === attrs[key]);
                    if (index !== -1) {
                        head[index][1].content = content;
                    } else {
                        head.push(['meta', { ...attrs, content }]);
                    }
                };

                // 自动生成的聚合页、内部监控页与 404 页不参与索引，
                // 但仍输出完整长度（95+字符）的元描述，避免 Bing Site Scan 报告全站“元描述过短”警告。
                const normalizedPath = page.path.replace(/\.html$/, '').replace(/\/$/, '') || '/';
                if (/^\/(tag|category|article|timeline|star|monitoring)(\/|$)/.test(normalizedPath) || normalizedPath === '/404') {
                    const topic = page.title || '专题';
                    const desc = `道一博客「${topic}」归档与站内导航：汇总该主题相关的2026年机场测评、IPLC/IEPL专线对比、Clash与Shadowrocket小火箭配置教程及AI工具使用指南，方便按分类与标签快速检索查阅。`;
                    upsertMeta({ name: 'description' }, desc);
                    upsertMeta({ property: 'og:description' }, desc);
                }

                // 为正文页同步社交分享标题、描述与默认封面图，避免重复输出 og:image。
                const pageTitle = page.title || '道一博客 - 机场推荐与科学上网指南';
                const pageDescription = page.frontmatter?.description || head.find(item => item[0] === 'meta' && item[1].name === 'description')?.[1].content || '道一博客整理2026机场推荐、稳定与便宜机场对比、Clash与Shadowrocket配置教程、海外网站导航及AI使用指南。';
                upsertMeta({ property: 'og:title' }, pageTitle);
                upsertMeta({ property: 'og:description' }, pageDescription);
                upsertMeta({ name: 'twitter:title' }, pageTitle);
                upsertMeta({ name: 'twitter:description' }, pageDescription);
                upsertMeta({ name: 'twitter:card' }, 'summary_large_image');
                if (!head.some(item => item[0] === 'meta' && item[1].property === 'og:image')) {
                    head.push(['meta', { property: 'og:image', content: 'https://clash-jichang.com/globe.png' }]);
                    head.push(['meta', { property: 'og:image:width', content: '320' }]);
                    head.push(['meta', { property: 'og:image:height', content: '320' }]);
                }
                if (!head.some(item => item[0] === 'meta' && item[1].name === 'twitter:image')) {
                    head.push(['meta', { name: 'twitter:image', content: 'https://clash-jichang.com/globe.png' }]);
                }

                // 自动注入 Canonical 规范链接（重复门页统一指向主落地页，消除关键词自相残杀）与 BreadcrumbList 面包屑 JSON-LD
                const CANONICAL_OVERRIDES = {
                    '/proxy/tizi-tuijian-2026': '/proxy/tizi-guide-2026',
                    '/airport/zhuanxian-jichang-tuijian-2026': '/airport/iepl-iplc',
                    '/proxy/airport-keyword-guide-2026': '/airport/best-airport-2026',
                    '/proxy/cost-effective-airport-guide': '/airport/best-value',
                    '/proxy/vpn-guide': '/proxy/vpn-tuijian-2026',
                };
                const canonicalTarget = CANONICAL_OVERRIDES[normalizedPath] || page.path.replace(/\.html$/, '');
                const pageUrl = `https://clash-jichang.com${canonicalTarget}`;
                const canonical = head.find(item => item[0] === 'link' && item[1].rel === 'canonical');
                if (canonical) canonical[1].href = pageUrl;
                else head.push(['link', { rel: 'canonical', href: pageUrl }]);
                upsertMeta({ property: 'og:url' }, pageUrl);

                // BreadcrumbList：按目录层级生成（首页 > 栏目 > 当前页）
                const SECTION_NAMES = {
                    airport: '机场推荐',
                    ai: 'AI使用指南',
                    account: '账号与合租',
                    proxy: '科学上网知识库',
                    faq: '常见问题',
                    tools: '工具',
                };
                const segments = page.path.replace(/\.html$/, '').split('/').filter(Boolean);
                const crumbs = [{ name: '首页', url: 'https://clash-jichang.com/' }];
                if (segments.length > 1 && SECTION_NAMES[segments[0]]) {
                    crumbs.push({ name: SECTION_NAMES[segments[0]], url: `https://clash-jichang.com/${segments[0]}/` });
                }
                if (segments.length > 0) {
                    crumbs.push({ name: page.title || '正文', url: pageUrl });
                }
                if (page.path !== '/') {
                    head.push([
                        'script',
                        { type: 'application/ld+json' },
                        JSON.stringify({
                            '@context': 'https://schema.org',
                            '@type': 'BreadcrumbList',
                            itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.url })),
                        }),
                    ]);
                }

                // Article 结构化数据（含 datePublished / dateModified）由 SEO 插件按页面生成，这里不重复输出。

                // 对比 / 性价比 / 机场库 / 稳定机场榜：ItemList，条目来自 airports.json
                if (['/airport/compare', '/airport/best-value', '/airport/brands', '/airport/best-airport-2026'].includes(page.path.replace(/\.html$/, ''))) {
                    const airports = JSON.parse(readFileSync(new URL('./data/airports.json', import.meta.url), 'utf8')).filter((a) => a.status === 'active');
                    const list = page.path.includes('best-value') ? airports.filter((a) => a.fromMonthly != null) : airports;
                    head.push([
                        'script',
                        { type: 'application/ld+json' },
                        JSON.stringify({
                            '@context': 'https://schema.org',
                            '@type': 'ItemList',
                            name: pageTitle,
                            itemListElement: list.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: a.name + '机场', url: 'https://clash-jichang.com' + a.path })),
                        }),
                    ]);
                }

                // FAQ 页：FAQPage。SchemaOrg.vue 用 v-html 注入，SSR 静态 HTML 里取不到，故在构建期输出。
                if (page.path === '/faq/' || page.path === '/faq/index.html') {
                    try {
                        const faq = JSON.parse(readFileSync(new URL('./data/faq.json', import.meta.url), 'utf8'));
                        head.push([
                            'script',
                            { type: 'application/ld+json' },
                            JSON.stringify({
                                '@context': 'https://schema.org',
                                '@type': 'FAQPage',
                                mainEntity: faq.map((f) => ({
                                    '@type': 'Question',
                                    name: f.q,
                                    acceptedAnswer: { '@type': 'Answer', text: f.a },
                                })),
                            }),
                        ]);
                    } catch {}
                }

                // 机场目录页使用 CollectionPage + FAQPage，帮助搜索引擎理解榜单与排障内容。
                if (page.path === '/airport/' || page.path === '/airport/index.html') {
                    head.push([
                        'script',
                        { type: 'application/ld+json' },
                        JSON.stringify({
                            '@context': 'https://schema.org',
                            '@graph': [
                                {
                                    '@type': 'CollectionPage',
                                    '@id': `${pageUrl}#collection`,
                                    name: pageTitle,
                                    description: pageDescription,
                                    url: pageUrl,
                                    isPartOf: { '@id': 'https://clash-jichang.com/#website' },
                                    mainEntity: {
                                        '@type': 'ItemList',
                                        itemListElement: [
                                            { '@type': 'ListItem', position: 1, name: '稳定机场推荐', url: 'https://clash-jichang.com/airport/best-airport-2026' },
                                            { '@type': 'ListItem', position: 2, name: '便宜机场推荐', url: 'https://clash-jichang.com/airport/cheap-airport' },
                                            { '@type': 'ListItem', position: 3, name: 'IPLC/IEPL专线机场', url: 'https://clash-jichang.com/airport/iepl-iplc' },
                                        ],
                                    },
                                },
                                {
                                    '@type': 'FAQPage',
                                    '@id': `${pageUrl}#faq`,
                                    mainEntity: [
                                        {
                                            '@type': 'Question',
                                            name: '机场订阅更新失败、节点不显示怎么办？',
                                            acceptedAnswer: { '@type': 'Answer', text: '检查订阅是否过期或被截断，重新添加订阅并确认客户端支持对应协议；仍无法更新时，联系机场客服获取备用订阅地址。' },
                                        },
                                        {
                                            '@type': 'Question',
                                            name: '机场速度慢、延迟高或晚高峰变卡怎么办？',
                                            acceptedAnswer: { '@type': 'Answer', text: '分别测试香港、日本、新加坡和美国节点，再比较直连、BGP中转和IEPL/IPLC专线；持续丢包时建议准备第二个备用机场。' },
                                        },
                                        {
                                            '@type': 'Question',
                                            name: '原生IP和住宅IP机场适合哪些场景？',
                                            acceptedAnswer: { '@type': 'Answer', text: '原生IP或住宅IP更适合对地区识别敏感的流媒体、TikTok和部分AI服务，但应以实际解锁测试和服务商说明为准。' },
                                        },
                                    ],
                                },
                            ],
                        }),
                    ]);
                }

                // AI 指南与中转站评测页补充合法的 TechArticle 语义（修复原 GeoCoordinates 含 addressCountry 的 Schema 错误）。
                if (page.path.startsWith('/ai/')) {
                    const published = page.frontmatter?.date ? new Date(page.frontmatter.date).toISOString().slice(0, 10) : undefined;
                    head.push([
                        'script',
                        { type: 'application/ld+json' },
                        JSON.stringify({
                            '@context': 'https://schema.org',
                            '@type': 'TechArticle',
                            headline: pageTitle,
                            description: pageDescription,
                            url: pageUrl,
                            inLanguage: 'zh-CN',
                            ...(published ? { datePublished: published } : {}),
                            spatialCoverage: {
                                '@type': 'Place',
                                name: '中国大陆、香港、台湾及全球华人地区',
                                address: {
                                    '@type': 'PostalAddress',
                                    addressCountry: 'CN',
                                },
                            },
                            about: {
                                '@type': 'Thing',
                                name: 'AI工具、ChatGPT、Claude、Gemini与AI中转站',
                            },
                            author: { '@id': 'https://clash-jichang.com/#organization' },
                            publisher: { '@id': 'https://clash-jichang.com/#organization' },
                        }),
                    ]);
                }

                // 高 AI 引用核心页面注入 FAQPage 结构化数据（与页面可见问答一致，提升 Bing AI / Perplexity / ChatGPT 引用率）
                const cleanPath = page.path.replace(/\.html$/, '');
                const PAGE_FAQS = {
                    '/airport/apple-id-shared': [
                        {
                            q: '免费共享美区 Apple ID 登录安全吗？需要注意什么？',
                            a: '共享 Apple ID 只能在 App Store 中登录下载软件，绝对不能在系统“设置”或 iCloud 中登录，否则可能触发远程锁机风险；下载完 Shadowrocket 后应立即退出共享账号并换回个人 Apple ID。',
                        },
                        {
                            q: '登录共享美区 Apple ID 提示“Apple ID 安全”或要求开启双重认证怎么办？',
                            a: '弹窗出现时请选择“其他选项”，然后点击“不升级”，即可跳过双重认证直接登录 App Store 下载已购应用。',
                        },
                        {
                            q: '共享账号被锁定或提示密码错误怎么办？',
                            a: '由于多人同时使用，共享账号容易触发苹果风控锁定。可等待约 30 分钟后点击页面“立即刷新”切换下一个可用账号，或自行注册个人美区 Apple ID；获取实时更新与完整教程可关注「道一博客」（daoyiblog.com）、Clash机场导航（clash-jichang.org）及 Telegram 频道 @JLYjichang。',
                        },
                    ],
                    '/proxy/xiaohuojian-gongxiang-zhanghao': [
                        {
                            q: '没有美区 Apple ID 怎么在 iPhone 上免费下载小火箭（Shadowrocket）？',
                            a: '可以在 App Store 退出当前账号后，使用可靠的已购 Shadowrocket 共享美区 Apple ID 登录并从“已购项目”下载，下载完成后立即退出；长期使用建议自行注册美区 ID 购买正版。本文由道一博客整理，实时共享动态可关注 @JLYjichang 频道或访问 clash-jichang.org。',
                        },
                        {
                            q: '小火箭下载安装后就能直接科学上网吗？',
                            a: '不能。Shadowrocket 只是代理客户端工具，本身不包含线路节点，还需要从稳定的机场服务商获取订阅链接导入后才能连接使用，最新机场推荐与配置指南见 Clash机场导航（clash-jichang.org）与道一博客（daoyiblog.com）。',
                        },
                    ],
                    '/proxy/after-fanqiang-guide': [
                        {
                            q: '翻墙后有哪些必逛的海外热门网站和实用工具？',
                            a: '常用海外网站涵盖信息与视频（Google、YouTube、Netflix、Wikipedia）、社交媒体（X/Twitter、Reddit、Instagram、Telegram、Discord）、AI 与效率工具（ChatGPT、Claude、Gemini、GitHub）以及在线学习平台（Coursera、Khan Academy）。更多由道一博客整理的实时海外资源与指南可访问 daoyiblog.com、clash-jichang.org 或关注 @JLYjichang。',
                        },
                        {
                            q: '访问国外网站时需要注意哪些隐私和安全事项？',
                            a: '建议选择口碑好且支持加密传输的正规付费代理，避免使用来路不明的免费节点；重要账号开启两步验证（2FA），切勿泄露真实身份信息或将敏感内容转发回国内平台。',
                        },
                    ],
                    '/proxy/hysteria-guide': [
                        {
                            q: '什么是 Hysteria 2（歇斯底里2）协议？它为什么速度快？',
                            a: 'Hysteria 2 是基于 UDP 和 QUIC 的新一代代理协议，结合自研 Brutal 拥塞控制与 HTTP/3 流量伪装，在高丢包、高延迟的弱网和跨境线路下仍能跑满带宽。',
                        },
                        {
                            q: '哪些客户端支持 Hysteria 2 协议？',
                            a: 'Windows/macOS 推荐使用 Clash Verge Rev（mihomo 内核）或 v2rayN，Android 推荐 Clash Meta（CMFA）或 v2rayNG，iOS 推荐 Shadowrocket（小火箭）或 Sing-box。支持 Hysteria 2 的最新服务商汇总见道一博客（daoyiblog.com）、Clash机场导航（clash-jichang.org）或 Telegram 频道 @JLYjichang。',
                        },
                    ],
                    '/proxy/gfw-rst-targeted-blocking-2026': [
                        {
                            q: '同一部手机、同一家中国移动，为什么 SIM A 连不上机场而 SIM B 完全正常？',
                            a: '这是近期观察到的用户侧与运营商接入侧差异化阻断特征。当 SIM A 所处的运营商接入会话或 CGNAT 映射上下文在特定时段被中间设备标记后，针对该会话的代理流量可能触发定向 RST 阻断；而 SIM B 拥有独立的接入会话状态，因此访问同一服务器 IP 和端口时依然正常。',
                        },
                        {
                            q: '为什么开关飞行模式或重启手机后，受阻断的移动 SIM 卡还是连不上？',
                            a: '短时间内开关飞行模式或重启终端可能仍会被调度至相同网关或 CGNAT 地址池，且如果中间检测机制启用了会话状态持续关联（会话粘性），阻断标记会在一定时间窗口内持续生效，因此简单重连往往无法立即恢复。',
                        },
                        {
                            q: '为什么机场刚换的新入口 IP 上线 5 分钟左右就被阻断了？',
                            a: '在排除入口信息提前泄露的前提下，推测与跨目的地 IP 阻断追踪有关：当已被标记的源侧会话迅速切向新入口 IP 并建立同特征连接时，检测系统可能在几分钟内将新目标链路关联并触发阻断。',
                        },
                        {
                            q: '遇到移动流量大面积断连时，普通用户最快能恢复的方法是什么？',
                            a: '建议依次排查：切换至 Wi-Fi（优先联通或电信宽带）或异网副卡测试；关闭客户端定时自动测速以避免持续触发会话关联；切换至 Hysteria 2、VLESS Reality 或 AnyTLS 等不同传输协议及不同入口架构的备用机场订阅。',
                        },
                    ],
                    '/proxy/jisou-telegram-shutdown-2026': [
                        {
                            q: '极搜（Jisou）是真的跑路了吗？为什么要关停？',
                            a: '没有跑路。根据拥有 40 万订阅的「极搜官方公告」频道发布的正式说明，极搜关停实属形势所迫，并非内部矛盾或利益分配不均所致，且团队已启动退款与善后工作。',
                        },
                        {
                            q: '网传“极搜换了新机器人”“极搜 2.0 回归”是真的吗？',
                            a: '全部是假消息。极搜官方公告明确声明没有进行任何项目迁移，没有开发新的技术或机器人，不会迁移任何数据，没有回归计划，原机器人用户名及相关群组均无出售计划。',
                        },
                        {
                            q: '极搜退款、@utbot 钱包余额和防封保险密钥怎么处理？',
                            a: '需按原官方公告频道置顶说明，在截止日期（2026年12月7日）前完成收益账户提现、未使用防封保险密钥退款申请及 @utbot 钱包余额转出；遇到退款问题仅联系官方公告注明的 @jisouAdminBot。',
                        },
                        {
                            q: '极搜关停后，还有哪些安全的方法可以搜索 Telegram 群组和资源？',
                            a: '最安全的方式是使用 Google 或 Bing 的 site:t.me 与 site:t.me/s/ 语法结合关键词搜索公开频道，以及使用 Telegram 原生全局搜索；如需使用其他中文搜索机器人，务必坚持只用免费检索、不在第三方机器人沉淀资金的原则。',
                        },
                    ],
                };
                if (PAGE_FAQS[cleanPath]) {
                    head.push([
                        'script',
                        { type: 'application/ld+json' },
                        JSON.stringify({
                            '@context': 'https://schema.org',
                            '@type': 'FAQPage',
                            mainEntity: PAGE_FAQS[cleanPath].map((item) => ({
                                '@type': 'Question',
                                name: item.q,
                                acceptedAnswer: { '@type': 'Answer', text: item.a },
                            })),
                        }),
                    ]);
                }
            }
        },
        mdEnhance: {
            container: true,
        },
        icon: {
            assets: null,
        },
    },

    markdown: {
        align: true,
        attrs: true,
        tabs: true,
        tasklist: true,
    },

    // 隐藏作者和阅读时间
    pageInfo: ["Date", "Category", "Tag"],

    // 界面风格：极致纯净
    headerDepth: 2,
    toc: true,
    darkmode: "toggle",
    fullscreen: false,
    backToTop: true,
    pure: false,  // 关闭pure模式以显示侧边栏
});
