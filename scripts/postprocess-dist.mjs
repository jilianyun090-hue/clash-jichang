/**
 * 构建后处理（在 vuepress build 之后运行）：
 * 1. 给联盟/推广外链加 rel="sponsored nofollow noopener"
 * 2. 修复 vuepress-theme-hope 生成的导航图标空 alt 与非法 JSON-LD "image":[""]
 * 3. 兜底审计全站 HTML 元描述，防止缺失或过短描述触发 Bing 警告
 * 4. 写入 _headers：安全响应头 + /go/* 不索引、不跟踪
 * 5. 从 sitemap.xml 删除 noindex / 重复归档页（兜底）
 * 6. 用干净源码 robots.txt 覆盖插件追加的冲突规则
 */
import fs from "fs";
import path from "path";

const dist = path.resolve("docs/.vuepress/dist");
if (!fs.existsSync(dist)) {
  console.warn("postprocess-dist: dist 不存在，已跳过");
  process.exit(0);
}

const hosts = new Set(["airportgo.org"]);
const airportsFile = path.resolve("docs/.vuepress/data/airports.json");
if (fs.existsSync(airportsFile)) {
  for (const a of JSON.parse(fs.readFileSync(airportsFile, "utf8"))) {
    if (a.affiliateUrl) {
      try {
        hosts.add(new URL(a.affiliateUrl).hostname);
      } catch {}
    }
  }
}

const PROMO_PARAM = /[?&](aff|ref|code|invite)=/i;
const isSponsored = (href) => {
  if (/^https?:/i.test(href) && PROMO_PARAM.test(href)) return true;
  if (/^https?:\/\/clash-jichang\.com\/go\//.test(href) || href.startsWith("/go/")) return true;
  try {
    return hosts.has(new URL(href).hostname);
  } catch {
    return false;
  }
};

// 指向新站的品牌导流外链统一加 rel="nofollow noopener"，防止老站权重/风控连坐传染
const BRAND_REDIRECT_HOSTS = new Set(["clash-jichang.org", "www.clash-jichang.org", "daoyiblog.com", "www.daoyiblog.com"]);
const isBrandGuideHost = (href) => {
  try {
    return BRAND_REDIRECT_HOSTS.has(new URL(href).hostname.toLowerCase());
  } catch {
    return false;
  }
};

let changedFiles = 0;
let changedLinks = 0;
let nofollowedBrandLinks = 0;
let fixedEmptySchemaImg = 0;
let fixedShortDesc = 0;
let totalHtml = 0;

const REL = "sponsored nofollow noopener";
const BRAND_REL = "nofollow noopener noreferrer";
const DEFAULT_IMG = "https://clash-jichang.com/globe.png";

const rewrite = (file) => {
  totalHtml++;
  const before = fs.readFileSync(file, "utf8");
  let after = before.replace(/<a\b([^>]*?)>/g, (tag, attrs) => {
    const href = (attrs.match(/\shref="([^"]*)"/) || [])[1];
    if (!href) return tag;
    if (isBrandGuideHost(href)) {
      nofollowedBrandLinks++;
      if (/\srel="/.test(attrs)) return `<a${attrs.replace(/\srel="[^"]*"/, ` rel="${BRAND_REL}"`)}>`;
      return `<a${attrs} rel="${BRAND_REL}">`;
    }
    if (!isSponsored(href)) return tag;
    changedLinks++;
    if (/\srel="/.test(attrs)) return `<a${attrs.replace(/\srel="[^"]*"/, ` rel="${REL}"`)}>`;
    return `<a${attrs} rel="${REL}">`;
  });

  // 修复导航 Logo 与 Telegram 图标空 alt
  after = after
    .replace(/<img class="vp-nav-logo" src="\/globe\.png" alt>/g, '<img class="vp-nav-logo" src="/globe.png" alt="道一博客">')
    .replace(/<img class="vp-icon" src="\/tg-plane\.svg" alt aria-hidden/g, '<img class="vp-icon" src="/tg-plane.svg" alt="Telegram频道" aria-hidden');

  // 修复 vuepress-theme-hope Article JSON-LD 中非法的 "image":[""]
  if (after.includes('"image":[""]')) {
    after = after.replace(/"image":\[""\]/g, `"image":["${DEFAULT_IMG}"]`);
    fixedEmptySchemaImg++;
  }

  // 兜底检查 meta description（确保没有任何 HTML 页面缺失或低于 50 字符）
  const descM = after.match(/<meta\s+name="description"\s+content="([^"]*)"\s*\/?>/i);
  const titleM = after.match(/<title>([^<]*)<\/title>/i);
  const pageTitle = (titleM ? titleM[1].replace(/\s*\|\s*道一博客\s*$/, "").trim() : "道一博客") || "道一博客";
  const fallbackDesc = `${pageTitle} - 道一博客整理2026年科学上网与机场公开套餐资料、IPLC/IEPL专线对比、Clash与Shadowrocket小火箭配置指南及AI工具使用参考，帮助按需求理性选型。`;

  if (!descM) {
    after = after.replace(/<\/head>/i, `<meta name="description" content="${fallbackDesc.replace(/"/g, "&quot;")}"></head>`);
    fixedShortDesc++;
  } else if (descM[1].trim().length < 50) {
    after = after.replace(descM[0], `<meta name="description" content="${fallbackDesc.replace(/"/g, "&quot;")}">`);
    fixedShortDesc++;
  }

  if (after !== before) {
    fs.writeFileSync(file, after);
    changedFiles++;
  }
};

const walk = (dir) => {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (name.endsWith(".html")) rewrite(p);
  }
};

walk(dist);
console.log(
  `postprocess-dist: 扫描 ${totalHtml} 个 HTML，rel 写入 ${changedLinks} 处，新站导流 nofollow 隔离 ${nofollowedBrandLinks} 处，修复空 Schema image ${fixedEmptySchemaImg} 处，兜底短描述 ${fixedShortDesc} 处（共修改 ${changedFiles} 个文件）`,
);

fs.writeFileSync(
  path.join(dist, "_headers"),
  [
    "/*",
    "  Strict-Transport-Security: max-age=31536000; includeSubDomains",
    "  X-Content-Type-Options: nosniff",
    "  X-Frame-Options: SAMEORIGIN",
    "  Referrer-Policy: strict-origin-when-cross-origin",
    "  Permissions-Policy: geolocation=(), microphone=(), camera=()",
    "",
    "/go/*",
    "  X-Robots-Tag: noindex, nofollow",
    "",
    "/links",
    "  X-Robots-Tag: noindex, follow",
    "",
    "/88c84cc09eb9474b917333238a285c60.txt",
    "  X-Robots-Tag: noindex, nofollow",
    "",
    "/12a9889fbf3e4ca29d6272a042c1dc73.txt",
    "  X-Robots-Tag: noindex, nofollow",
    "",
    "/35CCAB205AEAD2FDC8BEB03EB1519F89.txt",
    "  X-Robots-Tag: noindex, nofollow",
    "",
    "/7ed17addd6714c9bb9398a7251d90866.txt",
    "  X-Robots-Tag: noindex, nofollow",
    "",
  ].join("\n"),
);

const sitemapPath = path.join(dist, "sitemap.xml");
if (fs.existsSync(sitemapPath)) {
  const xml = fs.readFileSync(sitemapPath, "utf8");
  const skip =
    /<loc>https:\/\/clash-jichang\.com\/(tag|category|article|timeline|star|monitoring)(\/|<)|<loc>https:\/\/clash-jichang\.com\/(stats|links|404)(\.html)?<\/loc>|<loc>https:\/\/clash-jichang\.com\/(proxy\/tizi-tuijian-2026|airport\/zhuanxian-jichang-tuijian-2026|proxy\/airport-keyword-guide-2026|proxy\/cost-effective-airport-guide|proxy\/vpn-guide)(\.html)?<\/loc>/;
  let removed = 0;
  const out = xml.replace(/<url>[\s\S]*?<\/url>/g, (u) => (skip.test(u) ? (removed++, "") : u));
  fs.writeFileSync(sitemapPath, out);
  console.log(`postprocess-dist: sitemap 兜底移除 ${removed} 个低价值/重复归档页`);
}

const srcRobots = path.resolve("docs/.vuepress/public/robots.txt");
const distRobots = path.join(dist, "robots.txt");
if (fs.existsSync(srcRobots)) {
  fs.copyFileSync(srcRobots, distRobots);
  console.log("postprocess-dist: 已恢复干净的 robots.txt");
}
