# InternPilot | AI 实习投递决策助手

InternPilot 是一个面向大学生和研究生的 AI 实习投递决策助手。用户输入目标岗位 JD、自己的真实简历或经历、准备周期和当前求职状态后，系统会生成岗位分析、能力拆解、经历匹配、Gap 识别、投递建议、行动准备包、简历定制建议和模拟面试题。

## 产品定位

InternPilot 不是自动编造简历工具，而是基于真实经历的岗位匹配与表达优化工具。用户没有提供相关经历时，系统只会输出经历收集、项目补强和准备建议，不会生成虚假的履历内容。

## 核心功能

- 岗位画像分析
- JD 能力拆解
- PDF 简历上传与文本解析
- 真实经历匹配
- 能力 Gap 识别
- 投递建议
- 行动准备包
- 简历定制润色建议
- 模拟面试题生成
- localStorage 历史记录
- localStorage 轻量反馈记录

## 技术栈

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- OpenAI API 或兼容 OpenAI 格式的 LLM API
- pdfjs-dist，用于服务端提取 PDF 简历文本
- localStorage

## 本地运行

1. 安装依赖

```bash
npm install
```

2. 配置环境变量

```bash
cp .env.example .env.local
```

然后在 `.env.local` 中填写：

```bash
OPENAI_API_KEY=your_api_key_here
OPENAI_BASE_URL=https://api.openai.com/v1
OPENAI_MODEL=gpt-4o-mini
```

3. 启动开发服务器

```bash
npm run dev
```

访问 `http://localhost:3000`。

## 公网试用部署

`http://localhost:3000` 只能在本机访问。要发给外部用户试用，推荐部署到 Vercel，生成公网 HTTPS 链接。

1. 推送到 GitHub

```bash
git init
git add .
git commit -m "Initial InternPilot MVP"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

注意：不要提交 `.env.local`，项目已通过 `.gitignore` 忽略本地环境变量文件。

2. 在 Vercel 导入项目

- 打开 Vercel，选择 Import Git Repository。
- Framework Preset 选择 Next.js。
- Build Command 使用默认 `npm run build`。
- Install Command 使用默认 `npm install`。

3. 配置 Production 环境变量

在 Vercel Project Settings → Environment Variables 中添加：

```bash
OPENAI_API_KEY=your_api_key_here
OPENAI_BASE_URL=https://api.openai.com/v1
OPENAI_MODEL=gpt-4o-mini
```

这些变量只在服务端 API 路由中读取，不会写入前端页面代码。

4. 发布后检查

- 用手机流量打开 Vercel Production URL，确认不是只在本机可访问。
- 测试 JD + 手动经历分析。
- 测试 PDF 简历上传解析。
- 测试模型分析返回结果。

## 试用提醒

- 当前站内历史记录和反馈按钮保存在用户自己的浏览器 localStorage，不会集中回传给你。
- 如果需要集中收集反馈，可以把 Vercel 链接和问卷星、飞书问卷或 Google Form 链接一起发给用户。
- 小范围试用前建议在模型服务商后台设置额度或用量提醒，避免公开链接产生不可控调用费用。
- PDF 简历和 JD 会发送到你的服务端 API，再由服务端调用配置的 OpenAI 兼容模型服务。试用时建议提醒用户不要上传高度敏感的隐私信息。

## 项目结构

```text
app/
  api/analyze/route.ts      # LLM 分析 API
  api/parse-resume/route.ts # PDF 简历解析 API
  globals.css               # Tailwind 和全局样式
  layout.tsx
  page.tsx                  # 首页状态编排
components/
  InputForm.tsx
  ResumeInputSection.tsx
  PdfResumeUploader.tsx
  LoadingSteps.tsx
  HistoryPanel.tsx
  FeedbackButtons.tsx
  results/                  # 结果展示组件
lib/
  exampleData.ts
  storage.ts
  types.ts
```

## 后续迭代方向

- 接入 Supabase 保存用户、历史记录和反馈
- 增加用户登录和多设备同步
- 支持 DOCX 上传、OCR 扫描版简历识别与更强的结构化解析
- 增加岗位收藏、版本对比和导出功能
- 增加更严格的 JSON Schema 校验
- 增加作品集模板和面试练习模式
