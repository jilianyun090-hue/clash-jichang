---
title: "小火箭共享账号网站：2026免费美区苹果ID共享，每日更新已购暗影火箭(Shadowrocket)账号"
description: "小火箭共享账号网站2026：提供每30分钟检测更新的免费美区/港区共享Apple ID，可直接在App Store下载正版Shadowrocket（暗影火箭/小火箭）及Quantumult X等iOS代理工具，附防锁机安全登录红线与导入教程。"
category:
  - 客户端下载
  - 机场工具
tag:
  - 客户端配置
  - Shadowrocket
head:
  - - meta
    - name: keywords
      content: 小火箭共享账号网站, 暗影火箭, 影子火箭, 小火箭共享账号, 暗影火箭IOS, 美区ID共享, 苹果ID共享, Shadowrocket官网, 免费Apple ID, 小火箭下载, 梯子工具, 科学上网, 2026苹果ID
  - - meta
    - name: author
      content: "道一博客"
date: 2026-05-16
---

> 本文由「道一博客」整理发布 | 获取实时更新请关注 @JLYjichang Telegram 频道 | [查看完整机场推荐指南](https://clash-jichang.org/)

![Apple ID](https://i.ibb.co/V0QLjfy5/apple-ID.jpg)

本页由 **道一博客（[daoyiblog.com](https://daoyiblog.com/)）** 与 **Clash机场导航（[clash-jichang.org](https://clash-jichang.org/)）** 整理维护，提供免费美区/港区苹果 ID 共享查询（每 **30 分钟**自动检测更新）。你可直接在 iPhone/iPad 的 App Store 登录，免费下载正版 **Shadowrocket（暗影火箭 / 影子火箭 / 小火箭）** 等客户端，无需充值美金。若需实时小火箭共享通知与最新稳定节点，请关注 Telegram 频道 **[@JLYjichang](https://t.me/JLYjichang)**。

<!-- internal-link:airport -->
> 延伸阅读：小火箭装好后仍需要可用的节点订阅，可参考[机场推荐](/airport/)。

::: danger 风险提示（必看）
1. **⚠️ 只能在 App Store 登录，千万不要登录「iCloud」！** 否则可能导致锁机或隐私泄漏！
2. **⚠️ 本站不提供任何付费解锁服务，也不会索取任何个人信息。** 任何收费行为均为诈骗，请提高警惕。
:::

::: tip 使用须知
- 本资源来自海外社区贡献者，仅供学习和测试，请 2 小时内自行退出并删除。
- 登录后如弹出"开启双重认证"，请点击「**不升级**」或「其他选项 → 不升级」。
- 共享账号容易被锁，登录失败请尝试下一个或稍后刷新重试。
:::

## 共享账号列表

<div id="appleid-app">
  <div class="aid-toolbar">
    <span class="aid-status" id="aid-status">⏳ 正在加载最新账号...</span>
    <button class="aid-refresh-btn" id="aid-refresh-btn" onclick="window._aidLoad && window._aidLoad()">🔄 立即刷新</button>
  </div>
  <div class="accounts-grid" id="accountsGrid"></div>
</div>

<style>
.accounts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 16px;
  margin-top: 16px;
}
.account-card {
  border: 1px solid var(--c-border);
  border-radius: 12px;
  padding: 16px;
  background: var(--c-bg);
  box-shadow: 0 2px 8px rgba(0,0,0,.05);
  transition: transform .2s, box-shadow .2s;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.account-card:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(0,0,0,.1); }
.card-header { display: flex; justify-content: space-between; align-items: center; }
.card-email { font-size: 1em; font-weight: 600; color: var(--c-text); word-break: break-all; }
.card-status { font-size: .82em; color: #10b981; display: flex; align-items: center; gap: 4px; white-space: nowrap; }
.card-status::before { content:""; display:inline-block; width:6px; height:6px; border-radius:50%; background:#10b981; }
.card-meta { display: flex; justify-content: space-between; align-items: center; font-size: .82em; }
.region-badge { background: #2563eb; color: #fff; padding: 3px 10px; border-radius: 20px; font-weight: 500; }
.update-time { color: var(--c-text-light); }
.card-actions { display: flex; gap: 10px; }
.btn-copy {
  flex: 1; padding: 7px 0; border: 1px solid var(--c-border); border-radius: 8px;
  background: transparent; cursor: pointer; font-size: .88em; color: var(--c-text);
  transition: all .2s;
}
.btn-copy:hover { background: var(--c-bg-mute); border-color: #2563eb; color: #2563eb; }
.btn-copy.copied { border-color: #10b981; color: #10b981; }
.aid-toolbar { display:flex; align-items:center; justify-content:space-between; margin-bottom:12px; flex-wrap:wrap; gap:8px; }
.aid-status { color: var(--c-text-light); font-size: .9em; }
.aid-error { color: #ef4444; }
.aid-refresh-btn {
  padding: 5px 14px; border: 1px solid var(--c-border); border-radius: 8px;
  background: transparent; cursor: pointer; font-size: .85em; color: var(--c-text);
  transition: all .2s;
}
.aid-refresh-btn:hover { border-color: #2563eb; color: #2563eb; background: var(--c-bg-mute); }
</style>

<script>
// SSR 保护：仅在浏览器端执行，避免 VuePress 构建时 Node.js 报 window is not defined
if (typeof window !== 'undefined') {
  (function () {
    function maskEmail(e) {
      if (!e) return '';
      var at = e.indexOf('@');
      return at <= 2 ? e : e.slice(0, 2) + '***' + e.slice(at);
    }

    function copyText(text, btn) {
      var p = navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject();
      p.catch(function () {
        var ta = document.createElement('textarea');
        ta.value = text; document.body.appendChild(ta);
        ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
      }).then(function () {
        var orig = btn.textContent;
        btn.textContent = '✅ 已复制'; btn.classList.add('copied');
        setTimeout(function () { btn.textContent = orig; btn.classList.remove('copied'); }, 2000);
      });
    }

    function renderCards(accounts) {
      var grid = document.getElementById('accountsGrid');
      if (!grid) return;
      grid.innerHTML = '';
      accounts.forEach(function (acc) {
        var card = document.createElement('div');
        card.className = 'account-card';
        var email = acc.fullEmail || acc.email || '';
        var pw = acc.password || '';
        var region = acc.regionName || acc.region || '未知';
        var t = (acc.checkTime || '').slice(11, 19) || '--';
        card.innerHTML =
          '<div class="card-header">' +
            '<div class="card-email">' + maskEmail(email) + '</div>' +
            '<div class="card-status">' + (acc.status || '正常') + '</div>' +
          '</div>' +
          '<div class="card-meta">' +
            '<span class="region-badge">【' + region + '】</span>' +
            '<span class="update-time">检测: ' + t + '</span>' +
          '</div>' +
          '<div class="card-actions">' +
            '<button class="btn-copy" data-val="' + email + '">复制账号</button>' +
            '<button class="btn-copy" data-val="' + pw + '">复制密码</button>' +
          '</div>';
        card.querySelectorAll('.btn-copy').forEach(function (btn) {
          btn.addEventListener('click', function () { copyText(btn.dataset.val, btn); });
        });
        grid.appendChild(card);
      });
    }

    var REFRESH_INTERVAL = 5 * 60;
    var countdown = REFRESH_INTERVAL;
    var timer = null;

    function loadAccounts() {
      var status = document.getElementById('aid-status');
      var btn = document.getElementById('aid-refresh-btn');
      if (btn) btn.disabled = true;
      if (status) { status.classList.remove('aid-error'); status.textContent = '⏳ 正在更新...'; }

      var url = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
        ? 'https://fanqiangnan.com/data_sync.php'
        : '/api/appleid';

      fetch(url)
        .then(function (r) { return r.json(); })
        .then(function (json) {
          if (!json.success || !json.data) throw new Error('数据格式错误');
          var all = [];
          var groups = json.data.accounts || {};
          Object.values(groups).forEach(function (g) { if (Array.isArray(g)) all = all.concat(g); });
          if (all.length === 0) throw new Error('暂无可用账号，请稍后重试');
          if (status) status.textContent =
            '✅ 共 ' + all.length + ' 个账号  |  更新于 ' + new Date().toLocaleTimeString('zh-CN') + '  |  5分钟后自动刷新';
          renderCards(all);
          countdown = REFRESH_INTERVAL;
        })
        .catch(function (err) {
          if (status) { status.textContent = '❌ 加载失败：' + err.message; status.classList.add('aid-error'); }
        })
        .finally(function () { if (btn) btn.disabled = false; });
    }

    window._aidLoad = loadAccounts;

    function startTimer() {
      if (timer) clearInterval(timer);
      timer = setInterval(function () {
        countdown--;
        if (countdown <= 0) { countdown = REFRESH_INTERVAL; loadAccounts(); }
      }, 1000);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { loadAccounts(); startTimer(); });
    } else {
      loadAccounts();
      startTimer();
    }
  })();
}
</script>

---

[回到首页](/) | [客户端下载指南](/airport/software) | [更多工具](/proxy/)
