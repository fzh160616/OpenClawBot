# FocusFlow · Todo List

基于 **Next.js (React) + TypeScript + Tailwind CSS** 打造的现代化待办清单应用，具备以下特性：

- ✍️ 快速记录：输入待办后按下回车或点击“添加”即可创建任务。
- ✅ 核心操作：支持勾选完成、删除、按照「全部 / 未完成 / 已完成」筛选。
- 📊 实时统计：自动计算完成率与剩余任务数，帮助掌握节奏。
- 💾 本地持久化：任务状态存储在浏览器 `localStorage` 中，刷新页面不会丢失。
- 📱 自适应设计：针对桌面与移动端都做了排版与触控优化。

## 开发与运行

```bash
# 安装依赖
npm install

# 本地开发
npm run dev
# 默认会在 http://localhost:3000 启动

# 生产构建
npm run build

# 启动生产预览
npm run start
```

## 项目结构

```
src/
  app/
    layout.tsx     # 应用全局布局与元信息
    page.tsx       # Todo List 主页面
    globals.css    # Tailwind 基础样式与全局变量
public/
  favicon.ico 等静态资源
```

## 设计规范

- 纯色块搭配柔和阴影，避免蓝紫色渐变。
- 使用 Tailwind 原子类构建响应式布局，减少额外 CSS。
- 通过 `lucide-react` 图标增强交互提示。

欢迎根据业务场景继续扩展（如与后端同步、增加优先级、自定义标签等）。
