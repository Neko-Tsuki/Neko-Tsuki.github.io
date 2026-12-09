// 首帧前应用主题，避免明暗切换闪烁。
// 优先级：URL 覆盖 > 已保存的选择 > 系统偏好 > 按时间推断（06:00–19:00 亮色）。
(function () {
  var theme;
  try {
    var saved = localStorage.getItem("hp-theme");
    if (saved === "light" || saved === "dark") {
      theme = saved;
    }
  } catch (e) {
    /* localStorage 可能被禁用，忽略 */
  }

  if (!theme) {
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      theme = "light";
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      theme = "dark";
    } else {
      var h = new Date().getHours();
      theme = h >= 6 && h < 19 ? "light" : "dark";
    }
  }

  // 允许通过 ?theme=light|dark 临时覆盖（便于预览/分享指定主题）
  try {
    var q = new URLSearchParams(window.location.search).get("theme");
    if (q === "light" || q === "dark") theme = q;
  } catch (e) {
    /* ignore */
  }

  document.documentElement.setAttribute("data-theme", theme);
})();
