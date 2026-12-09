# 尘尘酱的个人主页

基于 **Vue 3 + TypeScript + Vite** 的个人主页，通过 **GitHub Pages** 部署，主域名 **https://meri.moe**。

## 特性

- 🌗 亮色 / 暗色主题，自动跟随系统，也支持手动切换并记忆选择
- ✨ 两种主题下的动态背景柔光（纯 CSS，尊重 `prefers-reduced-motion`）
- 🍃 可开关的飘落粒子特效（移动端降噪、后台标签页自动暂停）
- 🎀 Live2D 看板娘：仅桌面端、首屏之后按需懒加载，加载失败不影响页面
- 📱 响应式布局，适配手机 / 平板 / 桌面
- 🛡️ 安全策略：通过 `<meta>` 形式的 CSP、`referrer` 等约束，去除外部 CDN 依赖

## 开发

```bash
npm install
npm run dev        # 本地开发
npm run build      # 类型检查 + 构建到 dist/
npm run preview    # 预览构建结果
```

## 部署

推送到 `main` 分支后，GitHub Actions 会自动构建并把 `dist/` 发布到 `gh-pages` 分支，
GitHub Pages 从该分支提供服务，自定义域名写入 `CNAME`（`meri.moe`）。

本地手动发布：

```bash
npm run build
npx gh-pages -d dist          # 或使用仓库内的 Actions
```

## 目录

```
src/
  components/       MainContent.vue / BackgroundGlow.vue
  styles/theme.css  主题变量与全局样式
  assets/js/        粒子特效
public/             favicon、theme-init.js
```
