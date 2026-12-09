import { createApp } from "vue";
import MainContent from "./components/MainContent.vue";
import "./styles/theme.css";

createApp(MainContent).mount("#app");

/**
 * Live2D 看板娘：按需加载。
 * - 只在桌面端（宽屏）且用户未要求减少动态时加载；
 * - 等到页面 load 之后空闲时再加载，不阻塞首屏；
 * - 模型来自外部 CDN，加载失败时静默忽略，不影响主页。
 */
function prefersReducedMotion(): boolean {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

function whenIdle(task: () => void): void {
  const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => void })
    .requestIdleCallback;
  if (typeof ric === "function") {
    ric(task, { timeout: 2500 });
  } else {
    window.setTimeout(task, 1500);
  }
}

async function initLive2d(): Promise<void> {
  if (window.innerWidth < 900 || prefersReducedMotion()) return;

  try {
    const { loadOml2d } = await import("oh-my-live2d");
    loadOml2d({
      dockedPosition: "right",
      mobileDisplay: false,
      sayHello: true,
      transitionTime: 600,
      models: [
        {
          name: "Pio",
          path: "https://model.hacxy.cn/Pio/model.json",
          scale: 0.3,
          position: [0, 60],
          stageStyle: { height: 260, zIndex: 4 },
          mobileScale: 0.2,
        },
      ],
      statusBar: {
        disable: false,
        loadSuccessMessage: "看板娘加载完成",
        loadFailMessage: "看板娘加载失败",
        restMessage: "休息一下～",
      },
      tips: {
        welcomeTips: {
          message: {
            morning: "Hanlo，上午好，今天有什么安排呢？",
            daybreak: "早上好，今天是元气满满的一天！",
            afternoon: "下午好，今天过得还好吗？",
            dusk: "傍晚了，一天工作辛苦啦！",
            lateNight: "笨蛋！这么晚了还不去休息！zzzzz",
            noon: "午餐时间！吃点什么吧～",
            weeHours: "大！笨！蛋！这么晚了还不睡？当心熬夜变成大秃头！",
          },
        },
      },
    });
  } catch (error) {
    console.warn("[live2d] 加载失败，已忽略：", error);
  }
}

if (document.readyState === "complete") {
  whenIdle(initLive2d);
} else {
  window.addEventListener(
    "load",
    () => {
      whenIdle(initLive2d);
    },
    { once: true },
  );
}
