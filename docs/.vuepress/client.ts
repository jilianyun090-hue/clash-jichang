import { defineClientConfig } from "vuepress/client";
import UmamiStats from "./components/UmamiStats.vue";
import SchemaOrg from "./components/SchemaOrg.vue";
import NewbieGuide from "./components/NewbieGuide.vue";
import NewbieFloatButton from "./components/NewbieFloatButton.vue";
import FAQSearch from "./components/FAQSearch.vue";
import AirportComparison from "./components/AirportComparison.vue";

export default defineClientConfig({
  enhance({ app, router }) {
    app.component("UmamiStats", UmamiStats);
    app.component("SchemaOrg", SchemaOrg);
    app.component("NewbieGuide", NewbieGuide);
    app.component("NewbieFloatButton", NewbieFloatButton);
    app.component("FAQSearch", FAQSearch);
    app.component("AirportComparison", AirportComparison);

    // 顶部阅读进度条（使用 router.afterEach 替代 setInterval 轮询，零后台开销）
    if (typeof window !== "undefined") {
      let bar: HTMLElement | null = null;
      let rafId = 0;

      const ensureBar = () => {
        if (!bar || !document.body.contains(bar)) {
          bar = document.getElementById("scroll-progress-bar");
          if (!bar) {
            bar = document.createElement("div");
            bar.id = "scroll-progress-bar";
            document.body.appendChild(bar);
          }
        }
        return bar;
      };

      const updateProgress = () => {
        if (rafId) return;
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          const el = ensureBar();
          const scrollTop = window.scrollY || document.documentElement.scrollTop;
          const docHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;
          const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
          el.style.width = `${Math.min(100, Math.max(0, progress)).toFixed(2)}%`;
        });
      };

      window.addEventListener("scroll", updateProgress, { passive: true });
      window.addEventListener("resize", updateProgress, { passive: true });
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", updateProgress, {
          once: true,
        });
      } else {
        updateProgress();
      }

      router.afterEach(() => {
        window.setTimeout(updateProgress, 120);
      });
    }
  },
});
