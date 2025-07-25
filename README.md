# InstaCard

在线体验地址: [https://instacard.liduos.com](https://instacard.liduos.com)

**项目预览**

## 项目简介

InstaCard，使用 AI 生成精美知识卡片，支持自动排版、摘要生成，让内容更有传播力。

## 主要特性

- 预设模板：提供多个预设词汇模板，展示系统的创意能力
- 图像下载与复制：支持 HTML 和 PNG 格式的图像下载和复制功能
- 响应式设计：适配各种设备屏幕，提供流畅的用户体验

## 技术栈

- 前端框架：Next.js
- UI 组件：Tailwind CSS, ShadcnUI
- AI 集成：DEEPSEEK API

## 快速开始

1. 克隆仓库：

   ```
   git clone https://github.com/morsoli/InstaCard.git
   ```

2. 安装依赖：

   ```
   pnpm install
   ```

3. 设置环境变量：
   创建 `.env.local` 文件并添加以下内容：

   ```
   DEEPSEEK_API_KEY=your_api_key_here
   DEEPSEEK_API_URL=your_url_here
   ```

4. 运行开发服务器：

   ```
   pnpm dev
   ```

5. 在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看应用。

## 使用指南

1. 在输入框中输入任何汉语词汇。
2. 点击"智能排版"按钮。
3. 等待系统生成新的内容海报。
4. 查看生成的 HTML 图像。
5. 使用提供的按钮下载或复制图像。

## 贡献

我们欢迎任何形式的贡献！如果您有任何改进意见或发现了 bug，请创建 issue 或提交 pull request。

# [Markdown To Poster](https://github.com/gcui-art/markdown-to-image/blob/main/README_CN.md)

这个 React 组件用于将 Markdown 渲染为漂亮的社交媒体图片。此外，该项目还包括一个内置的 WEB Editor，一键部署后，可以当做 Markdown 转海报图片在线编辑器使用。

- [English](./README.md) | [中文](./README_CN.md)
- [DEMO & WEB Editor](https://readpo.com/zh/poster)
- [Deploy Editor with Vercel](https://vercel.com/new/clone?repository-url=https://github.com/gcui-art/markdown-to-image&root-directory=example&project-name=markdown-to-image&repository-name=markdown-to-image)
- [NPM:markdown-to-image](https://www.npmjs.com/package/markdown-to-image)

## 功能

- [x] 将 Markdown 渲染为适合社交分享的海报图片
- [x] 内置一个模板，支持模板扩展
- [x] 支持自定义主题，并且已内置9个主题
- [x] 支持复制为图像
- [x] 支持一键部署到 Vercel 等
- [x] 已集成图片跨域代理，可以方便的插入在线图片生成图文海报
- [x] 支持复制为HTML 代码，可粘贴到电子邮件和一些编辑器中
- [ ] 更多内置模板

## 如何使用

有两种使用 markdown-to-image 的方式：

- 在项目中集成：markdown-to-image 已导出为一个 React 组件，可以直接集成到您自己的项目中。
- 使用WEB UI：example路径中自带了一个 WEB Editor，部署后，可以当做在线编辑器使用。

### 在你的项目中集成

`markdown-to-image`导出了一个叫 Md2Poster 的组件以及其他三个子组件，你可以通过 npm 等安装使用。
