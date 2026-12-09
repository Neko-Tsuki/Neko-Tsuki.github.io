<template>
  <div class="bg-glow" aria-hidden="true">
    <span class="blob blob--a"></span>
    <span class="blob blob--b"></span>
    <span class="blob blob--c"></span>
  </div>
</template>

<script setup lang="ts">
// 纯装饰性背景光效。颜色由全局主题变量控制（见 MainContent.vue 的 data-theme 变量）。
</script>

<style scoped>
.bg-glow {
  position: fixed;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}

.blob {
  position: absolute;
  display: block;
  width: 46vmax;
  height: 46vmax;
  border-radius: 50%;
  filter: blur(64px);
  opacity: var(--glow-opacity, 0.55);
  will-change: transform;
  transform: translate3d(0, 0, 0);
}

.blob--a {
  top: -12vmax;
  left: -10vmax;
  background: radial-gradient(circle at 30% 30%, var(--glow-a, #4db6e1), transparent 68%);
  animation: drift-a 26s ease-in-out infinite;
}

.blob--b {
  right: -14vmax;
  top: 8vmax;
  background: radial-gradient(circle at 60% 40%, var(--glow-b, #a788fb), transparent 68%);
  animation: drift-b 32s ease-in-out infinite;
}

.blob--c {
  bottom: -16vmax;
  left: 20vmax;
  background: radial-gradient(circle at 50% 50%, var(--glow-c, #58d3c3), transparent 70%);
  animation: drift-c 38s ease-in-out infinite;
}

@keyframes drift-a {
  0%,
  100% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  50% {
    transform: translate3d(6vmax, 5vmax, 0) scale(1.12);
  }
}

@keyframes drift-b {
  0%,
  100% {
    transform: translate3d(0, 0, 0) scale(1.05);
  }
  50% {
    transform: translate3d(-7vmax, 6vmax, 0) scale(0.92);
  }
}

@keyframes drift-c {
  0%,
  100% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  50% {
    transform: translate3d(4vmax, -6vmax, 0) scale(1.15);
  }
}

/* 用户偏好减少动态：停止漂移，保留静态柔光 */
@media (prefers-reduced-motion: reduce) {
  .blob {
    animation: none !important;
  }
}

/* 小屏降低模糊成本 */
@media (max-width: 640px) {
  .blob {
    filter: blur(48px);
  }
}
</style>
