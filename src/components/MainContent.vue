<template>
  <div class="site">
    <transition name="boot-fade">
      <div v-if="booting" class="boot" role="status" aria-label="正在启动 Neko-Tsuki OS">
        <div class="boot-window">
          <div class="boot-titlebar">
            <span class="boot-title">Neko-Tsuki OS</span>
            <span class="boot-controls" aria-hidden="true"><span>_</span><span>□</span><span>✕</span></span>
          </div>
          <div class="boot-body">
            <div class="boot-avatar-frame">
              <img class="boot-avatar" :src="avatarUrl" alt="" aria-hidden="true" />
            </div>
            <p class="boot-sub">
              Starting up<span class="dots" aria-hidden="true"><span>.</span><span>.</span><span>.</span></span>
            </p>
            <div class="boot-progress" aria-hidden="true"><i></i></div>
          </div>
        </div>
        <p class="boot-hint">点击任意位置或按任意键跳过</p>
      </div>
    </transition>

    <header class="site-header">
      <div class="titlebar-main">
        <span class="site-name">尘尘酱的始发站</span>
        <span class="site-jp">在代码的世界里修行，在幻想的境界里生活。</span>
      </div>
      <div class="window-controls" aria-hidden="true">
        <span>_</span><span>□</span><span>✕</span>
      </div>
    </header>

    <div class="toolbar">
      <div class="menubar" role="menubar" aria-label="站点菜单">
        <a class="menu-btn" role="menuitem" href="#home"><span class="acc">(H)</span>OME</a>

        <div class="menu-root">
          <button
            class="menu-btn"
            type="button"
            role="menuitem"
            aria-haspopup="true"
            :aria-expanded="openMenu === 'links'"
            @click.stop="toggleMenu('links')"
          >
            <span class="acc">(L)</span>INKS
          </button>
          <ul v-if="openMenu === 'links'" class="menu-popup" role="menu" aria-label="链接" @click.stop>
            <li v-for="link in links" :key="link.href" role="none">
              <a
                class="menu-item"
                role="menuitem"
                :href="link.href"
                target="_blank"
                rel="noopener noreferrer"
                @click="closeMenus"
              >
                <span class="acc">({{ link.acc }})</span>
                <span>{{ link.label }}</span>
                <span class="menu-url">{{ link.url }}</span>
              </a>
            </li>
          </ul>
        </div>

        <div class="menu-root">
          <button
            class="menu-btn"
            type="button"
            role="menuitem"
            aria-haspopup="true"
            :aria-expanded="openMenu === 'view'"
            @click.stop="toggleMenu('view')"
          >
            <span class="acc">(V)</span>IEW
          </button>
          <ul v-if="openMenu === 'view'" class="menu-popup" role="menu" aria-label="视图" @click.stop>
            <li role="none">
              <button
                class="menu-item"
                type="button"
                role="menuitemcheckbox"
                :aria-checked="isDark"
                @click="toggleNightMode"
              >
                <span class="menu-check" aria-hidden="true">{{ isDark ? "✔" : "" }}</span>
                <span>夜间模式</span>
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div class="controls">
        <svg class="torii" viewBox="0 0 24 20" aria-hidden="true">
          <path
            d="M3 3h18M4.5 6.5h15M6.2 3.3 7 18M17.8 3.3 17 18"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
          />
        </svg>
        <span class="tag-label">PERSONAL WEB</span>
        <span class="since">Since 2024</span>
      </div>
    </div>

    <div class="layout-wrap">
      <div ref="scrollArea" class="layout" @scroll="onLayoutScroll">
      <aside class="sidebar">
        <div class="window-titlebar">
          <span class="window-title">Profile</span>
          <span class="window-buttons" aria-hidden="true"><span>_</span><span>□</span><span>✕</span></span>
        </div>
        <div class="window-body">
          <div class="avatar-frame">
            <img
              class="avatar"
              :src="avatarUrl"
              alt="尘尘酱 HokoriChan 的头像"
              width="120"
              height="120"
              decoding="async"
            />
          </div>
          <p class="handle">
            尘尘酱<br />
            <span class="handle-en">HokoriChan</span>
          </p>
          <p class="bio">
            个人势 Blogger、Coder、Cosplayer、音游玩家，偶尔是笨蛋⑨与车万厨。
          </p>

          <fieldset class="group">
            <legend>Now</legend>
            <p class="group-text">最近在重写这个主页，顺便整理旧文章。</p>
          </fieldset>

          <fieldset class="group">
            <legend>Interests</legend>
            <ul class="tags">
              <li v-for="tag in interests" :key="tag">{{ tag }}</li>
            </ul>
          </fieldset>
        </div>
      </aside>

      <main class="main">
        <section id="home" class="section">
          <h2 class="section-title">Introduction<span class="section-jp">はじめに</span></h2>
          <div class="section-body">
            <p>
              你好，欢迎来到这间小小的个人网页。我是尘尘酱（HokoriChan），一个喜欢东方
              Project、音游，也喜欢折腾网页的人。
            </p>
            <p>
              这里放着我参与的企划、正在做的东西，以及一些零散记录。没有精心的排期，更像是一本长期维护的手账——
              想起来就写两笔，然后慢慢把它留在网上。
            </p>
          </div>
        </section>

        <section id="links" class="section">
          <h2 class="section-title">Links<span class="section-jp">リンク</span></h2>
          <div class="section-body">
            <div class="link-buttons">
              <a
                v-for="link in links"
                :key="link.href"
                class="link-btn"
                :href="link.href"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span class="link-btn-label">{{ link.label }}</span>
                <span class="link-btn-url">{{ link.url }}</span>
              </a>
            </div>
          </div>
        </section>

        <section id="projects" class="section">
          <h2 class="section-title">Projects<span class="section-jp">製作</span></h2>
          <div class="section-body">
            <ul class="entry-list">
              <li v-for="project in projects" :key="project.name" class="entry">
                <div class="entry-head">
                  <span class="entry-name">{{ project.name }}</span>
                  <a
                    v-if="project.href"
                    class="entry-link"
                    :href="project.href"
                    target="_blank"
                    rel="noopener noreferrer"
                    >visit →</a
                  >
                  <span v-else class="entry-link is-muted">local only</span>
                </div>
                <p class="entry-desc">{{ project.desc }}</p>
              </li>
            </ul>
          </div>
        </section>

        <section id="diary" class="section">
          <h2 class="section-title">Recent Notes<span class="section-jp">日記</span></h2>
          <div class="section-body">
            <ul class="note-list">
              <li v-for="note in notes" :key="note.href" class="note">
                <time class="note-date" :datetime="note.date">{{ note.date }}</time>
                <a class="note-title" :href="note.href">{{ note.title }}</a>
              </li>
            </ul>
          </div>
        </section>

        <section id="about" class="section">
          <h2 class="section-title">Now<span class="section-jp">近況</span></h2>
          <div class="section-body">
            <dl class="now-list">
              <div v-for="item in nowItems" :key="item.label" class="now-row">
                <dt>{{ item.label }}</dt>
                <dd>{{ item.value }}</dd>
              </div>
            </dl>
          </div>
        </section>

      </main>
      </div>

      <div class="win-scrollbar" aria-hidden="true">
        <button class="ws-btn" type="button" tabindex="-1" @click="scrollByStep(-1)">▲</button>
        <div ref="trackEl" class="ws-track" @pointerdown="onTrackPointerDown">
          <div
            v-show="scrollbarVisible"
            class="ws-thumb"
            :style="thumbStyle"
            @pointerdown.stop="startThumbDrag"
          ></div>
        </div>
        <button class="ws-btn" type="button" tabindex="-1" @click="scrollByStep(1)">▼</button>
      </div>
    </div>

    <footer class="site-footer">
      <div class="status-bar" aria-label="站点信息">
        <span class="status-cell">© 2024–2026 Neko-Tsuki · 尘尘落落格</span>
        <span class="status-cell">内容版权归作者所有，转载请注明出处。</span>
        <span class="status-cell">Last updated <time :datetime="lastUpdated">{{ lastUpdated }}</time></span>
      </div>
      <div class="badges" aria-hidden="true">
        <span class="badge-88">NEKO<br />TSUKI</span>
        <span class="badge-88">PERSONAL<br />WEB</span>
        <span class="badge-88">TOUHOU<br />PROJECT</span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import avatarUrl from "../assets/padoru.webp";

type Theme = "light" | "dark";
type MenuName = "links" | "view";

interface Project {
  name: string;
  desc: string;
  href?: string;
}

interface Note {
  date: string;
  title: string;
  href: string;
}

interface LinkItem {
  label: string;
  href: string;
  url: string;
  acc: string;
}

const projects: Project[] = [
  {
    name: "Touhou Chronicle / 东方行状录",
    desc: "参与的东方 Project 同人刊物。",
    href: "https://www.touhouchronicle.com/",
  },
  {
    name: "尘尘落落格",
    desc: "用 Astro 搭建的个人博客，记录文章与日常。",
    href: "https://blog.meri.moe",
  },
  {
    name: "Personal Website",
    desc: "你正在看的这一页，与 AI Agent 共同创作，没有套用模板。",
    href: "https://meri.moe",
  },
  {
    name: "Homelab",
    desc: "自建服务与网络实验，暂时没有公开入口。",
  },
];

const notes: Note[] = [
  {
    date: "2026-09-25",
    title: "我竟然让 ClaudeCode 做出了我一辈子也想不出来的设计风格",
    href: "https://blog.meri.moe/posts/claude-code-about-refactor/",
  },
  {
    date: "2026-07-23",
    title: "让 AI 给自己写了个博客主题",
    href: "https://blog.meri.moe/posts/ai-coding-assistant/",
  },
  {
    date: "2026-07-02",
    title: "给 Waline 评论系统调教成 Firefly 的样子",
    href: "https://blog.meri.moe/posts/waline-firefly-theme/",
  },
  {
    date: "2025-12-01",
    title: "一篇琪露诺都能看懂的 Cosplay 指南",
    href: "https://blog.meri.moe/posts/touhou-cosplay/",
  },
];

const nowItems = [
  { label: "正在学习", value: "前端工程化、TypeScript，以及 CSS 里那些容易被忽略的细节。" },
  { label: "正在做", value: "重写个人主页，维护「尘尘落落格」博客。" },
  { label: "兴趣", value: "东方 Project、音游、Cosplay，以及独立网络文化。" },
  { label: "关于本站", value: "2024 年开始搭建，与 AI Agent 共同创作，没有使用建站模板。" },
];

const links: LinkItem[] = [
  { label: "Blog", href: "https://blog.meri.moe", url: "blog.meri.moe", acc: "B" },
  { label: "GitHub", href: "https://github.com/Neko-Tsuki", url: "github.com", acc: "G" },
  { label: "Fediverse", href: "https://nya.one/@hokori", url: "nya.one", acc: "F" },
  { label: "Friends", href: "https://blog.meri.moe/friends/", url: "blog.meri.moe", acc: "R" },
];

const interests = ["东方 Project", "音游", "Cosplay", "前端", "独立网络"];

const lastUpdated = new Date(__BUILD_TIME__).toISOString().slice(0, 10);

/* ---------- 自绘 Win98 滚动条 ---------- */
const scrollArea = ref<HTMLElement | null>(null);
const trackEl = ref<HTMLElement | null>(null);
const thumbHeight = ref(0);
const thumbTop = ref(0);
const scrollbarVisible = ref(false);
const thumbStyle = computed(() => ({
  height: `${thumbHeight.value}px`,
  transform: `translateY(${thumbTop.value}px)`,
}));

let resizeObserver: ResizeObserver | undefined;
let dragStartY = 0;
let dragStartScroll = 0;
let dragMaxTop = 1;

function updateScrollbar(): void {
  const el = scrollArea.value;
  const track = trackEl.value;
  if (!el || !track) return;
  const trackH = track.clientHeight;
  const scrollH = el.scrollHeight;
  const clientH = el.clientHeight;
  if (trackH <= 0 || scrollH <= clientH + 1) {
    scrollbarVisible.value = false;
    return;
  }
  const h = Math.max(24, Math.round((clientH / scrollH) * trackH));
  thumbHeight.value = Math.min(h, trackH);
  const maxTop = Math.max(0, trackH - thumbHeight.value);
  const ratio = el.scrollTop / Math.max(1, scrollH - clientH);
  thumbTop.value = Math.round(ratio * maxTop);
  scrollbarVisible.value = true;
}

function onLayoutScroll(): void {
  updateScrollbar();
}

function scrollByStep(direction: number): void {
  const el = scrollArea.value;
  if (!el) return;
  el.scrollTop += direction * 40;
}

function onTrackPointerDown(event: PointerEvent): void {
  const el = scrollArea.value;
  const track = trackEl.value;
  if (!el || !track) return;
  const rect = track.getBoundingClientRect();
  const maxTop = Math.max(1, track.clientHeight - thumbHeight.value);
  const y = event.clientY - rect.top - thumbHeight.value / 2;
  const ratio = Math.max(0, Math.min(1, y / maxTop));
  el.scrollTop = ratio * (el.scrollHeight - el.clientHeight);
  updateScrollbar();
}

function startThumbDrag(event: PointerEvent): void {
  const track = trackEl.value;
  if (!track || !scrollArea.value) return;
  event.preventDefault();
  dragStartY = event.clientY;
  dragStartScroll = scrollArea.value.scrollTop;
  dragMaxTop = Math.max(1, track.clientHeight - thumbHeight.value);
  window.addEventListener("pointermove", onThumbDrag);
  window.addEventListener("pointerup", stopThumbDrag, { once: true });
}

function onThumbDrag(event: PointerEvent): void {
  const el = scrollArea.value;
  if (!el) return;
  const delta = event.clientY - dragStartY;
  const range = el.scrollHeight - el.clientHeight;
  el.scrollTop = dragStartScroll + (delta / dragMaxTop) * range;
}

function stopThumbDrag(): void {
  window.removeEventListener("pointermove", onThumbDrag);
}

/* ---------- 标签标题 / 图标 ---------- */
const NORMAL_TITLE = "尘尘酱的始发站｜Neko-Tsuki 个人主页";
const AWAY_TITLE = "Aw, Snap! 页面崩溃了";
const AWAY_FAVICON = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16"><path d="M3.5 1h6.6L13 3.9V15H3.5z" fill="#f1f3f4" stroke="#5f6368" stroke-width="1"/><path d="M10.1 1v3h2.9" fill="none" stroke="#5f6368" stroke-width="1"/><circle cx="6.6" cy="8.3" r="0.85" fill="#5f6368"/><circle cx="9.9" cy="8.3" r="0.85" fill="#5f6368"/><path d="M6.2 11.6c1.1-1.1 3.1-1.1 4.2 0" fill="none" stroke="#5f6368" stroke-width="1" stroke-linecap="round"/></svg>',
)}`;
let normalFavicon = "/favicon.png";

function setFavicon(href: string, type: string): void {
  const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  if (!link) return;
  link.href = href;
  link.type = type;
}

function showAwayState(): void {
  document.title = AWAY_TITLE;
  setFavicon(AWAY_FAVICON, "image/svg+xml");
}

function showActiveState(): void {
  document.title = NORMAL_TITLE;
  setFavicon(normalFavicon, "image/png");
}

function onVisibilityChange(): void {
  if (document.hidden) {
    showAwayState();
  } else {
    showActiveState();
  }
}

function onWindowBlur(): void {
  showAwayState();
}

function onWindowFocus(): void {
  if (!document.hidden) showActiveState();
}

const theme = ref<Theme>("light");
const isDark = computed(() => theme.value === "dark");
const openMenu = ref<MenuName | null>(null);

const bootParams = new URLSearchParams(window.location.search);
const bootReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
const bootForce = bootParams.get("boot") === "1";
const bootDisabled = bootParams.get("noboot") === "1";
let bootSeen = false;
try {
  bootSeen = sessionStorage.getItem("hp-boot-shown") === "1";
} catch {
  /* 隐私模式下忽略 */
}
// 首次进入才播放；同会话内再次进入自动跳过。?boot=1 强制播放，?noboot=1 关闭。
const booting = ref(bootForce || (!bootDisabled && !bootReducedMotion && !bootSeen));
let bootTimer: number | undefined;

function cleanupBootListeners(): void {
  document.removeEventListener("keydown", onBootSkip);
  document.removeEventListener("pointerdown", onBootSkip);
}

function finishBoot(): void {
  booting.value = false;
  if (bootTimer !== undefined) {
    window.clearTimeout(bootTimer);
    bootTimer = undefined;
  }
  cleanupBootListeners();
}

function onBootSkip(): void {
  finishBoot();
}

function applyTheme(next: Theme): void {
  theme.value = next;
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem("hp-theme", next);
  } catch {
    /* 隐私模式下忽略存储失败 */
  }
}

function toggleNightMode(): void {
  applyTheme(isDark.value ? "light" : "dark");
  closeMenus();
}

function toggleMenu(name: MenuName): void {
  openMenu.value = openMenu.value === name ? null : name;
}

function closeMenus(): void {
  openMenu.value = null;
}

function onDocumentClick(): void {
  closeMenus();
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === "Escape") closeMenus();
}

onMounted(() => {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  theme.value = currentTheme === "light" ? "light" : "dark";
  document.addEventListener("click", onDocumentClick);
  document.addEventListener("keydown", onKeydown);

  document.title = NORMAL_TITLE;
  const iconLink = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  const iconHref = iconLink?.getAttribute("href");
  if (iconHref) normalFavicon = iconHref;
  document.addEventListener("visibilitychange", onVisibilityChange);
  window.addEventListener("blur", onWindowBlur);
  window.addEventListener("focus", onWindowFocus);

  if (booting.value) {
    try {
      sessionStorage.setItem("hp-boot-shown", "1");
    } catch {
      /* ignore */
    }
    bootTimer = window.setTimeout(finishBoot, 1800);
    document.addEventListener("keydown", onBootSkip);
    document.addEventListener("pointerdown", onBootSkip);
  }

  resizeObserver = new ResizeObserver(() => updateScrollbar());
  if (scrollArea.value) resizeObserver.observe(scrollArea.value);
  if (trackEl.value) resizeObserver.observe(trackEl.value);
  void nextTick(updateScrollbar);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", onDocumentClick);
  document.removeEventListener("keydown", onKeydown);
  document.removeEventListener("visibilitychange", onVisibilityChange);
  window.removeEventListener("blur", onWindowBlur);
  window.removeEventListener("focus", onWindowFocus);
  document.title = NORMAL_TITLE;
  cleanupBootListeners();
  resizeObserver?.disconnect();
  window.removeEventListener("pointermove", onThumbDrag);
  if (bootTimer !== undefined) {
    window.clearTimeout(bootTimer);
    bootTimer = undefined;
  }
});
</script>

<style scoped>
.site {
  display: flex;
  flex-direction: column;
  max-width: 1120px;
  margin: 24px auto;
  height: calc(100vh - 48px);
  height: calc(100dvh - 48px);
  overflow: hidden;
  background: var(--surface);
  border: 2px solid;
  border-color: var(--bevel-light) var(--bevel-dark) var(--bevel-dark) var(--bevel-light);
  box-shadow: 2px 2px 0 var(--bevel-shadow);
}

/* ---------- 标题栏 ---------- */
.site-header {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 3px 4px 3px 8px;
  background: linear-gradient(90deg, var(--title-a), var(--title-b));
  color: var(--accent-text);
}

.titlebar-main {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 8px;
  min-width: 0;
}

.site-name {
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--accent-text);
}

.site-jp {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.82);
}

.window-controls {
  display: flex;
  flex: none;
  gap: 2px;
}

.window-controls span,
.window-buttons span {
  width: 16px;
  height: 14px;
  display: grid;
  place-items: center;
  font-size: 9px;
  line-height: 1;
  color: var(--text);
  background: var(--surface);
  border: 1px solid;
  border-color: var(--bevel-light) var(--bevel-dark) var(--bevel-dark) var(--bevel-light);
}

/* ---------- 菜单栏 ---------- */
.toolbar {
  position: relative;
  z-index: 20;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 2px 12px;
  padding: 1px 4px 2px;
  background: var(--surface);
  border-bottom: 1px solid var(--bevel-dark);
  box-shadow: inset 0 -1px 0 var(--bevel-light);
}

.menubar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1px;
}

.menu-root {
  position: relative;
}

.menu-btn {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  font-family: var(--font-ui);
  font-size: 12px;
  line-height: 1.4;
  color: var(--text);
  background: transparent;
  border: 1px solid transparent;
  border-radius: 0;
  text-decoration: none;
  cursor: pointer;
}

.menu-btn:hover,
.menu-btn[aria-expanded="true"] {
  color: var(--accent-text);
  background: var(--accent);
  border-color: var(--accent);
}

.acc {
  font-family: var(--font-mono);
  font-size: 10px;
  opacity: 0.85;
}

.menu-popup {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 30;
  min-width: 210px;
  margin: 0;
  padding: 2px;
  list-style: none;
  background: var(--surface);
  border: 2px solid;
  border-color: var(--bevel-light) var(--bevel-dark) var(--bevel-dark) var(--bevel-light);
  box-shadow: 2px 2px 0 var(--bevel-shadow);
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  padding: 3px 10px 3px 6px;
  font-family: var(--font-ui);
  font-size: 12px;
  line-height: 1.5;
  color: var(--text);
  background: transparent;
  border: 0;
  border-radius: 0;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
}

.menu-item:hover,
.menu-item:focus-visible {
  color: var(--accent-text);
  background: var(--accent);
  outline: none;
}

.menu-item .acc {
  flex: none;
}

.menu-url {
  margin-left: auto;
  font-family: var(--font-mono);
  font-size: 9px;
  opacity: 0.7;
}

.menu-check {
  flex: none;
  width: 12px;
  text-align: center;
  font-size: 11px;
}

.controls {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.torii {
  width: 18px;
  height: 15px;
  color: var(--text-secondary);
}

.tag-label {
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 0.1em;
  color: var(--text-secondary);
  border: 1px solid var(--border);
  padding: 1px 4px;
}

.since {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-secondary);
}

/* ---------- 布局 ---------- */
.layout-wrap {
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
}

.layout {
  flex: 1 1 auto;
  min-width: 0;
  overflow-y: auto;
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 16px;
  padding: 16px;
  align-items: start;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.layout::-webkit-scrollbar {
  display: none;
}

/* ---------- 侧栏（Win98 窗口） ---------- */
.sidebar {
  background: var(--surface);
  border: 2px solid;
  border-color: var(--bevel-light) var(--bevel-dark) var(--bevel-dark) var(--bevel-light);
}

.window-titlebar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 2px 3px 2px 6px;
  background: linear-gradient(90deg, var(--title-a), var(--title-b));
  color: var(--accent-text);
}

.window-title {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.window-buttons {
  display: flex;
  gap: 2px;
}

.window-buttons span {
  width: 14px;
  height: 13px;
  font-size: 8px;
}

.window-body {
  padding: 10px;
}

.avatar-frame {
  width: 126px;
  margin: 0 auto 8px;
  padding: 2px;
  background: var(--surface);
  border: 1px solid;
  border-color: var(--bevel-dark) var(--bevel-light) var(--bevel-light) var(--bevel-dark);
}

.avatar {
  display: block;
  width: 120px;
  height: 120px;
  object-fit: cover;
}

.handle {
  margin: 0;
  text-align: center;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.4;
}

.handle-en {
  font-family: var(--font-mono);
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 0.06em;
  color: var(--text-secondary);
}

.bio {
  margin: 8px 0 0;
  padding: 5px 6px;
  font-size: 12px;
  line-height: 1.6;
  color: var(--field-text);
  background: var(--field-bg);
  border: 1px solid;
  border-color: var(--bevel-dark) var(--bevel-light) var(--bevel-light) var(--bevel-dark);
}

.group {
  min-width: 0;
  margin: 10px 0 0;
  padding: 8px;
  border: 1px solid var(--bevel-dark);
  box-shadow: inset 0 0 0 1px var(--bevel-light);
}

.group legend {
  padding: 0 4px;
  font-size: 11px;
  font-weight: 700;
  color: var(--text);
}

.group-text {
  margin: 0;
  font-size: 12px;
  color: var(--text-secondary);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 3px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.tags li {
  padding: 0 6px;
  font-size: 11px;
  line-height: 1.6;
  color: var(--text);
  background: var(--surface);
  border: 1px solid;
  border-color: var(--bevel-light) var(--bevel-dark) var(--bevel-dark) var(--bevel-light);
}

/* ---------- 主内容 ---------- */
.main {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 0;
}

.section {
  background: var(--surface);
  border: 2px solid;
  border-color: var(--bevel-light) var(--bevel-dark) var(--bevel-dark) var(--bevel-light);
  scroll-margin-top: 8px;
}

.section-title {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin: 0;
  padding: 2px 6px;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--accent-text);
  background: linear-gradient(90deg, var(--title-a), var(--title-b));
}

.section-jp {
  font-family: var(--font-mono);
  font-size: 9.5px;
  font-weight: 400;
  opacity: 0.85;
}

.section-body {
  padding: 10px 12px;
}

.section-body p {
  margin: 0 0 8px;
}

.section-body p:last-child {
  margin-bottom: 0;
}

.entry-list,
.note-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.entry {
  padding: 7px 0;
  border-bottom: 1px dotted var(--border);
}

.entry:last-child {
  border-bottom: none;
}

.entry-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 4px 10px;
}

.entry-name {
  font-size: 13px;
  font-weight: 700;
}

.entry-link {
  font-family: var(--font-mono);
  font-size: 10px;
}

.entry-link.is-muted {
  color: var(--text-secondary);
  text-decoration: none;
}

.entry-desc {
  margin: 2px 0 0;
  font-size: 12px;
  color: var(--text-secondary);
}

.note {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
  gap: 10px;
  align-items: baseline;
  padding: 5px 0;
  border-bottom: 1px dotted var(--border);
}

.note:last-child {
  border-bottom: none;
}

.note-date {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-secondary);
}

.note-title {
  font-size: 12.5px;
}

.now-list {
  margin: 0;
}

.now-row {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
  gap: 10px;
  padding: 5px 0;
  border-bottom: 1px dotted var(--border);
}

.now-row:last-child {
  border-bottom: none;
}

.now-row dt {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 700;
  color: var(--accent);
}

.now-row dd {
  margin: 0;
  font-size: 12.5px;
}

/* Links（横向平铺按钮） */
.link-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.link-btn {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  padding: 4px 12px;
  color: var(--text);
  text-decoration: none;
  background: var(--surface);
  border: 1px solid;
  border-color: var(--bevel-light) var(--bevel-dark) var(--bevel-dark) var(--bevel-light);
  box-shadow: inset 1px 1px 0 var(--surface-raised);
  border-radius: 0;
}

.link-btn:hover,
.link-btn:focus-visible {
  color: var(--accent-text);
  background: var(--accent);
}

.link-btn:active {
  border-color: var(--bevel-dark) var(--bevel-light) var(--bevel-light) var(--bevel-dark);
  box-shadow: inset 1px 1px 0 var(--border);
}

.link-btn-label {
  font-size: 12.5px;
  font-weight: 700;
}

.link-btn-url {
  font-family: var(--font-mono);
  font-size: 9.5px;
  opacity: 0.75;
}

@media (max-width: 520px) {
  .link-btn {
    flex: 1 1 calc(50% - 8px);
    justify-content: center;
  }
}

/* ---------- 状态栏 ---------- */
.site-footer {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px 16px;
  padding: 4px 6px;
  background: var(--surface);
  border-top: 1px solid var(--bevel-dark);
  box-shadow: inset 0 1px 0 var(--bevel-light);
}

.status-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.status-cell {
  padding: 0 6px;
  font-size: 11px;
  line-height: 1.7;
  color: var(--text-secondary);
  border: 1px solid;
  border-color: var(--bevel-dark) var(--bevel-light) var(--bevel-light) var(--bevel-dark);
}

.status-cell:first-child {
  color: var(--text);
}

.badges {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.badge-88 {
  width: 88px;
  height: 31px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-family: var(--font-mono);
  font-size: 8px;
  line-height: 1.15;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
  background: var(--surface-raised);
  border: 1px solid;
  border-color: var(--bevel-light) var(--bevel-dark) var(--bevel-dark) var(--bevel-light);
}

/* ---------- 开机动画 ---------- */
.boot {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  background: var(--bg);
}

.boot-window {
  width: min(320px, calc(100vw - 48px));
  background: var(--surface);
  border: 2px solid;
  border-color: var(--bevel-light) var(--bevel-dark) var(--bevel-dark) var(--bevel-light);
  box-shadow: 2px 2px 0 var(--bevel-shadow);
}

.boot-titlebar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 2px 3px 2px 6px;
  background: linear-gradient(90deg, var(--title-a), var(--title-b));
  color: var(--accent-text);
}

.boot-title {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.boot-controls {
  display: flex;
  gap: 2px;
}

.boot-controls span {
  width: 14px;
  height: 13px;
  display: grid;
  place-items: center;
  font-size: 8px;
  color: var(--text);
  background: var(--surface);
  border: 1px solid;
  border-color: var(--bevel-light) var(--bevel-dark) var(--bevel-dark) var(--bevel-light);
}

.boot-body {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 16px 14px 14px;
}

.boot-avatar-frame {
  padding: 2px;
  background: var(--surface);
  border: 1px solid;
  border-color: var(--bevel-dark) var(--bevel-light) var(--bevel-light) var(--bevel-dark);
}

.boot-avatar {
  display: block;
  width: 72px;
  height: 72px;
  object-fit: cover;
}

.boot-sub {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.08em;
  color: var(--text-secondary);
}

.dots span {
  animation: boot-blink 1.2s infinite;
}

.dots span:nth-child(2) {
  animation-delay: 0.2s;
}

.dots span:nth-child(3) {
  animation-delay: 0.4s;
}

.boot-progress {
  width: 100%;
  height: 14px;
  padding: 2px;
  background: var(--field-bg);
  border: 1px solid;
  border-color: var(--bevel-dark) var(--bevel-light) var(--bevel-light) var(--bevel-dark);
  overflow: hidden;
}

.boot-progress i {
  display: block;
  width: 34%;
  height: 100%;
  background: repeating-linear-gradient(90deg, var(--accent) 0 6px, var(--title-b) 6px 12px);
  animation: boot-slide 1.15s linear infinite;
}

.boot-hint {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.06em;
  color: var(--accent-text);
  opacity: 0.8;
}

.boot-fade-leave-active {
  transition: opacity 0.4s ease;
}

.boot-fade-leave-to {
  opacity: 0;
}

@keyframes boot-blink {
  0%,
  100% {
    opacity: 0.2;
  }

  50% {
    opacity: 1;
  }
}

@keyframes boot-slide {
  from {
    transform: translateX(-110%);
  }

  to {
    transform: translateX(320%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .boot {
    display: none;
  }
}

/* ---------- Win98 自绘滚动条 ---------- */
.win-scrollbar {
  flex: none;
  width: 17px;
  display: flex;
  flex-direction: column;
  background: var(--surface-sunken);
  border-left: 1px solid var(--bevel-dark);
  box-shadow: inset 1px 0 0 var(--bevel-light);
  user-select: none;
  touch-action: none;
}

.ws-btn {
  flex: none;
  width: 16px;
  height: 16px;
  padding: 0;
  display: grid;
  place-items: center;
  font-family: var(--font-mono);
  font-size: 8px;
  line-height: 1;
  color: var(--text);
  background: var(--surface);
  border: 1px solid;
  border-color: var(--bevel-light) var(--bevel-dark) var(--bevel-dark) var(--bevel-light);
  border-radius: 0;
  cursor: pointer;
}

.ws-btn:active {
  border-color: var(--bevel-dark) var(--bevel-light) var(--bevel-light) var(--bevel-dark);
}

.ws-track {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  margin: 1px 0;
  cursor: pointer;
}

.ws-thumb {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  background: var(--surface);
  border: 1px solid;
  border-color: var(--bevel-light) var(--bevel-dark) var(--bevel-dark) var(--bevel-light);
  box-shadow: inset 1px 1px 0 var(--surface-raised);
  cursor: grab;
}

.ws-thumb:active {
  cursor: grabbing;
}

/* ---------- 做旧排版 ---------- */
.handle,
.bio,
.group-text,
.side-now,
.section-body,
.entry-desc,
.note-title,
.now-row dd {
  font-family: var(--font-text);
  letter-spacing: 0.015em;
}

.section-body,
.bio,
.group-text,
.side-now {
  text-shadow: 0 0 0.35px rgba(0, 0, 0, 0.2);
}

/* ---------- 响应式 ---------- */
@media (max-width: 820px) {
  .site {
    margin: 8px;
    height: calc(100vh - 16px);
    height: calc(100dvh - 16px);
  }

  .layout {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 10px;
  }

  .toolbar {
    align-items: flex-start;
  }

  .avatar-frame {
    margin-left: 0;
    margin-right: auto;
  }

  .handle {
    text-align: left;
  }
}

@media (max-width: 520px) {
  .site-jp {
    display: none;
  }

  .note,
  .now-row {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .win-scrollbar {
    display: none;
  }

  .layout {
    scrollbar-width: thin;
    scrollbar-color: var(--surface) var(--surface-sunken);
  }

  .layout::-webkit-scrollbar {
    display: block;
    width: 10px;
  }

  .layout::-webkit-scrollbar-track {
    background: var(--surface-sunken);
  }

  .layout::-webkit-scrollbar-thumb {
    background: var(--surface);
    border: 1px solid var(--bevel-dark);
  }
}
</style>
