import fs from 'fs';
import path from 'path';

const sitemapPath = path.resolve('docs/.vuepress/dist/sitemap.xml');
const docsRoot = path.resolve('docs');

function buildDateMap() {
  const map = new Map();
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === '.vuepress' || entry.name === 'node_modules') continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.name.endsWith('.md')) {
        const text = fs.readFileSync(full, 'utf8');
        const fm = (text.match(/^---\r?\n([\s\S]*?)\r?\n---/) || [])[1] || '';
        const dateM = fm.match(/^date:\s*["']?(\d{4}-\d{2}-\d{2})/m);
        let rel = path.relative(docsRoot, full).split(path.sep).join('/').replace(/\.md$/, '');
        let urlPath;
        if (rel === 'index' || rel === 'README') urlPath = '/';
        else if (rel.endsWith('/README')) urlPath = '/' + rel.replace(/\/README$/, '/');
        else urlPath = '/' + rel;
        if (dateM) {
          map.set(`https://clash-jichang.com${urlPath}`, `${dateM[1]}T00:00:00.000Z`);
        }
      }
    }
  };
  if (fs.existsSync(docsRoot)) walk(docsRoot);
  return map;
}

try {
  if (!fs.existsSync(sitemapPath)) {
    console.warn(`⚠️ fix-sitemap: 未能在 ${sitemapPath} 找到 sitemap.xml，已跳过。`);
    process.exit(0);
  }

  let content = fs.readFileSync(sitemapPath, 'utf8');

  // 1. 统一干净链接（移除 .html 后缀）
  if (content.includes('.html</loc>')) {
    content = content.replace(/\.html<\/loc>/g, '</loc>');
    console.log('✅ fix-sitemap: 成功移除了 sitemap.xml 中所有的 .html 后缀');
  }

  // 2. 检测浅克隆或全站提交导致的虚假统一 lastmod（超过 70% URL 同一时间戳）
  const lastmods = [...content.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
  const freq = new Map();
  for (const lm of lastmods) freq.set(lm, (freq.get(lm) || 0) + 1);
  const maxSame = Math.max(0, ...freq.values());
  const isUniformFakeLastmod = lastmods.length >= 10 && maxSame / lastmods.length >= 0.7;

  if (isUniformFakeLastmod) {
    const dateMap = buildDateMap();
    let replacedWithDate = 0;
    let strippedFake = 0;
    content = content.replace(/<url>([\s\S]*?)<\/url>/g, (block, inner) => {
      const loc = (inner.match(/<loc>([^<]+)<\/loc>/) || [])[1];
      const realDate = loc ? dateMap.get(loc) : null;
      if (realDate) {
        replacedWithDate++;
        return block.replace(/<lastmod>[^<]+<\/lastmod>/, `<lastmod>${realDate}</lastmod>`);
      }
      strippedFake++;
      return block.replace(/<lastmod>[^<]+<\/lastmod>/, '');
    });
    console.log(
      `✅ fix-sitemap: 检测到全站统一虚假 lastmod (${maxSame}/${lastmods.length})，已还原 ${replacedWithDate} 条真实文档日期，移除 ${strippedFake} 条失真时间戳`
    );
  }

  fs.writeFileSync(sitemapPath, content, 'utf8');
} catch (e) {
  console.error('❌ fix-sitemap 遇到错误:', e);
}
