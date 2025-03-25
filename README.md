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