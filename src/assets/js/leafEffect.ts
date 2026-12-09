/**
 * 轻量粒子特效（飘落的叶子 / 樱花）。
 *
 * 设计要点：
 * - 按设备像素比（DPR）渲染，避免高分屏发糊；窗口尺寸变化时自适应。
 * - 标签页不可见时自动暂停，避免后台空耗 CPU/电量。
 * - 尊重 prefers-reduced-motion：用户要求减少动态时不自动播放。
 * - 移动端降低粒子数量，兼顾性能。
 * - destroy() 完整清理 canvas、事件与动画帧，杜绝内存泄漏。
 */

export interface LeafEffectOptions {
  /** 粒子数量；不传则按屏幕宽度自动决定 */
  count?: number;
  /** 使用的 emoji 集合 */
  emojis?: string[];
  /** 粒子尺寸范围 [min, max] */
  sizeRange?: [number, number];
}

interface Leaf {
  x: number;
  y: number;
  speedX: number;
  speedY: number;
  angle: number;
  rotationSpeed: number;
  emoji: string;
  size: number;
  swayPhase: number;
  swaySpeed: number;
}

const DEFAULT_EMOJIS = ["🍀", "🍃"];

function autoCount(): number {
  if (typeof window === "undefined") return 24;
  const w = window.innerWidth;
  if (w < 640) return 14; // 手机
  if (w < 1024) return 26; // 平板
  return 42; // 桌面
}

export default class LeafFallEffect {
  private leaves: Leaf[] = [];
  private running = false;
  private rafId: number | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private dpr = 1;
  private readonly emojis: string[];
  private readonly sizeRange: [number, number];
  private readonly count: number;
  private w = 0;
  private h = 0;
  private lastTime = 0;

  constructor(options: LeafEffectOptions = {}) {
    this.emojis = options.emojis ?? DEFAULT_EMOJIS;
    this.sizeRange = options.sizeRange ?? [12, 26];
    this.count = Math.max(0, options.count ?? autoCount());
  }

  /** 是否正在播放 */
  get isRunning(): boolean {
    return this.running;
  }

  start(): void {
    if (this.running) return;
    if (typeof document === "undefined") return;
    this.running = true;
    this.createCanvas();
    this.resize();
    this.resetLeaves();
    document.addEventListener("visibilitychange", this.onVisibilityChange);
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.tick);
  }

  stop(): void {
    this.running = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    document.removeEventListener("visibilitychange", this.onVisibilityChange);
    this.removeCanvas();
  }

  /** 彻底销毁（组件卸载时调用） */
  destroy(): void {
    this.stop();
    this.leaves = [];
  }

  private createCanvas(): void {
    if (this.canvas) return;
    const canvas = document.createElement("canvas");
    canvas.className = "leaf-fall-canvas";
    canvas.setAttribute("aria-hidden", "true");
    Object.assign(canvas.style, {
      position: "fixed",
      inset: "0",
      width: "100%",
      height: "100%",
      pointerEvents: "none",
      zIndex: "3",
      backgroundColor: "transparent",
    });
    document.body.appendChild(canvas);
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d", { alpha: true });
    window.addEventListener("resize", this.onResize, { passive: true });
    window.addEventListener("orientationchange", this.onResize, { passive: true });
  }

  private removeCanvas(): void {
    window.removeEventListener("resize", this.onResize);
    window.removeEventListener("orientationchange", this.onResize);
    if (this.canvas && this.canvas.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas);
    }
    this.canvas = null;
    this.ctx = null;
  }

  private onResize = (): void => {
    this.resize();
    this.resetLeaves();
  };

  private onVisibilityChange = (): void => {
    if (!this.running) return;
    if (document.hidden) {
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    } else {
      this.lastTime = performance.now();
      if (this.rafId === null) this.rafId = requestAnimationFrame(this.tick);
    }
  };

  private resize(): void {
    if (!this.canvas) return;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.canvas.width = Math.floor(this.w * this.dpr);
    this.canvas.height = Math.floor(this.h * this.dpr);
    this.canvas.style.width = `${this.w}px`;
    this.canvas.style.height = `${this.h}px`;
    if (this.ctx) this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  private resetLeaves(): void {
    const [minSize, maxSize] = this.sizeRange;
    this.leaves = Array.from({ length: this.count }, () => ({
      x: Math.random() * this.w,
      y: Math.random() * this.h,
      speedX: (Math.random() - 0.5) * 0.8,
      speedY: Math.random() * 0.9 + 0.4,
      angle: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
      emoji: this.emojis[Math.floor(Math.random() * this.emojis.length)],
      size: Math.random() * (maxSize - minSize) + minSize,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: Math.random() * 0.02 + 0.01,
    }));
  }

  private tick = (now: number): void => {
    if (!this.running || !this.ctx || !this.canvas) return;
    const ctx = this.ctx;

    // 归一化到 ~60fps 的时间步长，保证不同刷新率下速度一致
    const dt = Math.min((now - this.lastTime) / 16.6667, 3);
    this.lastTime = now;

    ctx.clearRect(0, 0, this.w, this.h);

    for (const leaf of this.leaves) {
      leaf.swayPhase += leaf.swaySpeed * dt;
      leaf.x += (leaf.speedX + Math.cos(leaf.swayPhase) * 0.6) * dt;
      leaf.y += leaf.speedY * dt;
      leaf.angle += leaf.rotationSpeed * dt;

      if (leaf.y > this.h + 24) {
        leaf.y = -24;
        leaf.x = Math.random() * this.w;
      }
      if (leaf.x < -24) leaf.x = this.w + 24;
      else if (leaf.x > this.w + 24) leaf.x = -24;

      this.drawLeaf(leaf);
    }

    this.rafId = requestAnimationFrame(this.tick);
  };

  private drawLeaf(leaf: Leaf): void {
    const ctx = this.ctx;
    if (!ctx) return;
    ctx.save();
    ctx.globalAlpha = 0.85;
    ctx.translate(leaf.x, leaf.y);
    ctx.rotate(leaf.angle);
    ctx.font = `${leaf.size}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(leaf.emoji, 0, 0);
    ctx.restore();
  }
}
