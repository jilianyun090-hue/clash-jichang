/**
 * 构建前校验：
 * 1. docs 下所有 md 的 frontmatter 必须是合法 YAML，并包含 title。
 * 2. 禁止两个不同页面使用完全相同的 title（防止首页与栏目页撞名）。
 * 3. 检测 description 过短或标题高频重复词堆砌并输出警告。
 */
import fs from "fs";
import path from "path";
import matter from "gray-matter";

const walk = (d) =>
  fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(d, e.name);
    if (e.isDirectory()) return e.name === ".vuepress" || e.name === "node_modules" ? [] : walk(p);
    return e.name.endsWith(".md") ? [p] : [];
  });

let errors = 0;
let warnings = 0;
const titleMap = new Map();

for (const f of walk("docs")) {
  try {
    const raw = fs.readFileSync(f, "utf8");
    const { data } = matter(raw);
    const isHome = data.home === true;
    const hasTitle = isHome || typeof data.title === "string" || /^# /m.test(raw);
    if (!hasTitle) {
      console.error(`❌ 缺少 title: ${f}`);
      errors++;
    }
    if (typeof data.title === "string" && data.title.trim()) {
      const t = data.title.trim();
      if (titleMap.has(t)) {
        console.error(`❌ 重复 title: "${t}" 同时出现在 ${titleMap.get(t)} 与 ${f}`);
        errors++;
      } else {
        titleMap.set(t, f);
      }
      // 关键词堆砌检测：单个标题中“机场”或“推荐”重复 >= 3 次
      const jcCount = (t.match(/机场/g) || []).length;
      const tjCount = (t.match(/推荐/g) || []).length;
      if (jcCount >= 3 || tjCount >= 3) {
        console.warn(`⚠️ 疑似标题关键词堆砌(${f}): "${t}"`);
        warnings++;
      }
    }
    if (typeof data.description === "string" && data.description.length > 0 && data.description.length < 50) {
      console.warn(`⚠️ description 过短(${data.description.length}): ${f}`);
      warnings++;
    }
  } catch (e) {
    console.error(`❌ frontmatter 解析失败: ${f}\n  ${String(e.message).split("\n")[0]}`);
    errors++;
  }
}
console.log(errors ? `共 ${errors} 个错误，${warnings} 条警告` : `✅ frontmatter 与 SEO 护栏校验通过（${warnings} 条警告）`);
process.exit(errors ? 1 : 0);
