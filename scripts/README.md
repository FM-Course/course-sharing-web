# 生成脚本说明

## 脚本文件

### `generate-structure.js`
前端页面生成脚本，负责：
1. 读取外部拆分状态：`../build-data/state/index.json` + `../build-data/state/courses/*.json`（可通过 `BUILD_DATA_DIR`、`CONTENT_INDEX_PATH` 或 `--manifest` 指定）
2. 使用 `docs/.vitepress/templates/course_template.md` 模板生成每门课程页面（`docs/courses/<Course>.md`）
3. 生成课程列表页 `docs/courses/index.md`
4. 生成分类索引页 `docs/courses/categories.md`
5. 清理 manifest 中已不存在的课程页面（保留 `index.md`、`categories.md`、`选课攻略.md`）

## 使用方法

```bash
npm install          # 安装依赖

npm run generate     # 仅生成课程页面
npm run dev          # 生成页面 + 启动 VitePress 开发服务器 (5173)
npm run build        # 构建生产版本到 docs/.vitepress/dist/
npm run preview      # 预览构建结果
npm run deploy       # 等同于 npm run generate && npm run build
```

## 文件结构

```
frontend/
├── docs/
│   ├── .vitepress/
│   │   ├── config.js              # 读取 manifest.json 生成导航与侧边栏
│   │   ├── public/                # 静态资源（manifest.json 不放在此处）
│   │   ├── templates/
│   │   │   └── course_template.md # 课程页面模板
│   │   └── theme/
│   │       ├── index.js
│   │       ├── tracker.js         # 页面上报 /log/pageview
│   │       └── components/FileTree.vue
│   └── courses/                   # 生成的课程页面 + index.md + categories.md
├── scripts/
│   └── generate-structure.js      # 主生成脚本
└── package.json
```

## 数据源

- **`../build-data/state/index.json` 与 `../build-data/state/courses/*.json`**（项目根目录，不进入 git）
  - 由根目录 `npm run content:scan`（`update/scripts/update-frontend-info.js`）生成
  - 包含课程文件树（含文件大小、预打包信息）与课程元数据（title/name、code、category、rank、comment）
  - 前端生成的 `docs/courses/*.md` 已被 `.gitignore` 忽略，不再进入 git 仓库
  - 可运行 `node scripts/generate-structure.js --manifest /path/to/manifest.json --output-dir /tmp/courses` 指定路径
  - 不再使用 `course-info.json`、`comments.json`、`metadata/` 目录或旧的 `manifest.py` 脚本

## 模板占位符

课程页面通过字符串替换渲染（非 Jinja2）：

- `{{ course_title }}`：课程标题
- `{{ course_comment }}`：课程简介（来自 README 正文）
- `{{ course_structure }}`：目录结构的 JSON 字符串
- `{{ course_download_url }}`：课程级 ZIP 下载地址（`/folder/<Course>`）

模板文件：`docs/.vitepress/templates/course_template.md`

下载链接使用相对路径 `/file/`、`/folder/`，由 Nginx 代理到本地下载服务器（端口 8787）。
