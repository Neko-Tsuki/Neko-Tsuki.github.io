<template>
  <div class="page">
    <BackgroundGlow />

    <p class="site-title" aria-hidden="true">HokoriChan's Website();</p>

    <main class="content">
      <section class="profile card" aria-labelledby="profile-name">
        <div class="avatar-wrap">
          <img
            class="avatar"
            :src="avatarUrl"
            :alt="`${name} 的头像`"
            width="240"
            height="240"
            decoding="async"
            fetchpriority="high"
          />
        </div>

        <div class="intro">
          <h1 id="profile-name" class="name">{{ name }}</h1>
          <h2 class="title">
            <span class="title-text">{{ typedTitle }}</span>
            <span class="cursor" aria-hidden="true"></span>
          </h2>
          <p class="desc">{{ description }}</p>
        </div>
      </section>

      <nav class="actions" aria-label="站点导航">
        <a class="btn" :href="blogUrl">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M4 5.5A1.5 1.5 0 0 1 5.5 4h9L20 9.5v9A1.5 1.5 0 0 1 18.5 20h-13A1.5 1.5 0 0 1 4 18.5v-13Z"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linejoin="round"
            />
            <path d="M14 4v6h6" fill="none" stroke="currentColor" stroke-width="1.6" />
          </svg>
          <span>博客</span>
        </a>

        <a class="btn" :href="friendsUrl">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="8" cy="9" r="2" fill="none" stroke="currentColor" stroke-width="1.6" />
            <circle cx="16" cy="9" r="2" fill="none" stroke="currentColor" stroke-width="1.6" />
            <circle cx="5.5" cy="13.5" r="1.6" fill="none" stroke="currentColor" stroke-width="1.4" />
            <circle cx="18.5" cy="13.5" r="1.6" fill="none" stroke="currentColor" stroke-width="1.4" />
            <path
              d="M12 13c-2 0-3.6 1.4-3.6 2.9 0 .9.7 1.4 1.6 1.4.8 0 1.3-.4 2-.4s1.2.4 2 .4c.9 0 1.6-.5 1.6-1.4C15.6 14.4 14 13 12 13Z"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linejoin="round"
            />
          </svg>
          <span>喵友们</span>
        </a>

        <a class="btn" :href="fediverseUrl" target="_blank" rel="noopener noreferrer">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6" />
            <path d="M4 12h16M12 4c2.2 2.2 3.3 5 3.3 8s-1.1 5.8-3.3 8c-2.2-2.2-3.3-5-3.3-8S9.8 6.2 12 4Z" fill="none" stroke="currentColor" stroke-width="1.4" />
          </svg>
          <span>喵窝</span>
        </a>

        <button class="btn" type="button" :aria-pressed="isDark" @click="toggleTheme">
          <svg v-if="isDark" class="icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.6" />
            <path
              d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.1 5.1l1.6 1.6M17.3 17.3l1.6 1.6M18.9 5.1l-1.6 1.6M6.7 17.3l-1.6 1.6"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </svg>
          <svg v-else class="icon" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M20 14.2A8 8 0 1 1 9.8 4a6.4 6.4 0 0 0 10.2 10.2Z"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linejoin="round"
            />
          </svg>
          <span>{{ isDark ? "日间模式" : "夜间模式" }}</span>
        </button>
      </nav>
    </main>

    <button
      class="fx-toggle"
      type="button"
      :aria-pressed="fxEnabled"
      :title="fxEnabled ? '关闭飘落特效' : '开启飘落特效'"
      :aria-label="fxEnabled ? '关闭飘落特效' : '开启飘落特效'"
      @click="toggleFx"
    >
      <span aria-hidden="true">{{ fxEnabled ? "🍃" : "🚫" }}</span>
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import BackgroundGlow from "./BackgroundGlow.vue";
import LeafFallEffect from "../assets/js/leafEffect";
import avatarUrl from "../assets/padoru.webp";

type Theme = "light" | "dark";

const name = "尘尘酱 HokoriChan";
const fullTitle =
  "个人势 Blogger, Coder, Cosplayer, 音游玩家, 以及笨蛋⑨和车万厨";
const description =
  "很高兴你能找到咱ˋ( ° ▽、° ) ！\n你可以叫咱『尘尘酱』或者『鹿鹿酱』。\n什么都会又好像什么都不会，前端开发绝赞学习中！👋";

const blogUrl = "https://blog.meri.moe";
const friendsUrl = "https://blog.meri.moe/friends/";
const fediverseUrl = "https://nya.one/@hokori";

const theme = ref<Theme>("dark");
const isDark = computed(() => theme.value === "dark");

const typedTitle = ref("");
const fxEnabled = ref(false);

let typeTimer: number | undefined;
let effect: LeafFallEffect | null = null;

function applyTheme(next: Theme): void {
  theme.value = next;
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem("hp-theme", next);
  } catch {
    /* 忽略隐私模式下的存储限制 */
  }
}

function toggleTheme(): void {
  applyTheme(isDark.value ? "light" : "dark");
}

function prefersReducedMotion(): boolean {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function startFx(): void {
  if (!effect) effect = new LeafFallEffect();
  effect.start();
  fxEnabled.value = true;
}

function stopFx(): void {
  effect?.stop();
  effect = null;
  fxEnabled.value = false;
}

function toggleFx(): void {
  if (fxEnabled.value) {
    stopFx();
    try {
      localStorage.setItem("hp-fx", "off");
    } catch {
      /* ignore */
    }
  } else {
    startFx();
    try {
      localStorage.setItem("hp-fx", "on");
    } catch {
      /* ignore */
    }
  }
}

function startTyping(): void {
  if (prefersReducedMotion()) {
    typedTitle.value = fullTitle;
    return;
  }
  let i = 0;
  typedTitle.value = "";
  typeTimer = window.setInterval(() => {
    i += 1;
    typedTitle.value = fullTitle.slice(0, i);
    if (i >= fullTitle.length && typeTimer !== undefined) {
      window.clearInterval(typeTimer);
      typeTimer = undefined;
    }
  }, 42);
}

onMounted(() => {
  // 与 theme-init.js 保持一致：读取首帧已应用的主题
  const current = document.documentElement.getAttribute("data-theme");
  theme.value = current === "light" ? "light" : "dark";

  startTyping();

  // 飘落特效：尊重用户选择与减少动态偏好，移动端默认关闭以省电
  const savedFx = (() => {
    try {
      return localStorage.getItem("hp-fx");
    } catch {
      return null;
    }
  })();
  const autoEnable = !prefersReducedMotion() && window.innerWidth >= 768;
  const shouldEnable = savedFx === "on" ? true : savedFx === "off" ? false : autoEnable;
  if (shouldEnable) startFx();
});

onBeforeUnmount(() => {
  if (typeTimer !== undefined) window.clearInterval(typeTimer);
  effect?.destroy();
  effect = null;
});
</script>

<style scoped>
.page {
  position: relative;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: clamp(1rem, 4vw, 2.5rem);
  isolation: isolate;
}

.site-title {
  position: absolute;
  top: clamp(1rem, 3vw, 2rem);
  left: clamp(1rem, 3vw, 3rem);
  margin: 0;
  font-size: clamp(0.85rem, 2.4vw, 1.15rem);
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--accent);
  opacity: 0.75;
  user-select: none;
  pointer-events: none;
}

.content {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 920px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(1.25rem, 3vw, 2rem);
  animation: rise 0.7s var(--ease) both;
}

.card {
  width: 100%;
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: clamp(1.25rem, 4vw, 2.5rem);
  padding: clamp(1.5rem, 4vw, 3rem);
  background: var(--card);
  border: 1px solid var(--card-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  animation: rise 0.7s var(--ease) both;
  animation-delay: 0.05s;
}

.avatar-wrap {
  position: relative;
  width: clamp(140px, 20vw, 200px);
  height: clamp(140px, 20vw, 200px);
  justify-self: center;
}

.avatar-wrap::after {
  content: "";
  position: absolute;
  inset: -10px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--ring), transparent 70%);
  filter: blur(12px);
  z-index: -1;
  opacity: 0.9;
}

.avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  border: 3px solid var(--accent);
  box-shadow: 0 0 30px -8px var(--ring);
  animation: float 7s ease-in-out infinite;
}

.intro {
  min-width: 0;
}

.name {
  margin: 0;
  font-size: clamp(1.6rem, 4.5vw, 2.4rem);
  font-weight: 800;
  line-height: 1.2;
  color: var(--name-color);
  letter-spacing: 0.01em;
}

.title {
  margin: 0.4rem 0 0;
  font-size: clamp(0.95rem, 2.6vw, 1.25rem);
  font-weight: 600;
  line-height: 1.5;
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  min-height: 1.6em;
  word-break: break-word;
}

.cursor::after {
  content: "|";
  margin-left: 1px;
  -webkit-text-fill-color: var(--accent);
  color: var(--accent);
  animation: blink 1s steps(1) infinite;
}

.desc {
  margin: 0.9rem 0 0;
  font-size: clamp(0.9rem, 2.4vw, 1rem);
  color: var(--text-dim);
  white-space: pre-line;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  width: 100%;
  animation: rise 0.7s var(--ease) both;
  animation-delay: 0.12s;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.6rem 1.15rem;
  font: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--btn-text);
  background: var(--btn-bg);
  border: 1px solid var(--card-border);
  border-radius: var(--radius-pill);
  text-decoration: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition:
    background-color 0.25s var(--ease),
    color 0.25s var(--ease),
    transform 0.25s var(--ease),
    box-shadow 0.25s var(--ease);
}

.btn:hover,
.btn:focus-visible {
  background: var(--btn-hover-bg);
  color: var(--btn-hover-text);
  transform: translateY(-2px);
  box-shadow: 0 10px 24px -12px var(--accent);
}

.btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.btn:active {
  transform: translateY(0);
}

.icon {
  width: 1.15em;
  height: 1.15em;
  flex: none;
}

.fx-toggle {
  position: fixed;
  right: max(1rem, env(safe-area-inset-right));
  bottom: max(1rem, env(safe-area-inset-bottom));
  z-index: 5;
  width: 44px;
  height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  line-height: 1;
  color: var(--btn-text);
  background: var(--btn-bg);
  border: 1px solid var(--card-border);
  border-radius: 50%;
  cursor: pointer;
  box-shadow: var(--shadow);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition:
    background-color 0.25s var(--ease),
    transform 0.25s var(--ease);
}

.fx-toggle:hover,
.fx-toggle:focus-visible {
  background: var(--btn-hover-bg);
  transform: scale(1.06);
}

.fx-toggle:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

@keyframes blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}

/* 移动端：单列居中、按钮铺满、标题回到文档流 */
@media (max-width: 720px) {
  .card {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .intro {
    text-align: center;
  }

  .site-title {
    position: static;
    margin-bottom: 0.5rem;
    text-align: center;
  }
}

@media (max-width: 480px) {
  .actions {
    flex-direction: column;
  }

  .btn {
    width: 100%;
  }
}
</style>
