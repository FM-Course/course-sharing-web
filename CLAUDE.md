# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with the frontend of this repository.

## Frontend Overview

This is the VitePress + Vue 3 static site frontend for the CourseSharing platform.

**Key Technologies:**
- VitePress 1.6.4 - Static site generator
- Vue 3.5.30 - UI framework
- Custom FileTree component for folder navigation

## Directory Structure

```
frontend/
├── docs/
│   ├── .vitepress/
│   │   ├── config.js          # VitePress configuration
│   │   ├── theme/
│   │   │   ├── index.js       # Theme entry
│   │   │   ├── tracker.js     # Reports page views to /log/pageview
│   │   │   └── components/
│   │   │       └── FileTree.vue  # File tree component
│   │   ├── public/            # 静态资源目录（manifest.json 不再放入此处）
│   │   └── templates/         # 课程页面模板
│   ├── courses/               # Auto-generated course pages
│   ├── guide/                 # Usage guide
│   ├── contribute/            # Contribution guide
│   ├── thanks/                # Acknowledgments
│   └── index.md               # Homepage
├── scripts/
│   └── generate-structure.js  # Page generation script
└── package.json
```

## Common Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Generate structure and start VitePress dev server (debug mode) |
| `npm run build` | Build production static site |
| `npm run generate` | Only generate course pages from manifest |
| `npm run deploy` | Generate and build for production |

Download URLs use relative paths (`/file/`, `/folder/`) resolved by Nginx to the local download server.

## Key Files

### Configuration
- **`docs/.vitepress/config.js`**: VitePress config with navigation, sidebar generation from `manifest.json`

### Components
- **`docs/.vitepress/theme/components/FileTree.vue`**: Recursive file tree component with:
  - Folder sorting (folders before files, alphabetical)
  - Recursive collapse/expand
  - Streaming downloads with progress
  - ZIP folder downloads

### Build Script
- **`scripts/generate-structure.js`**: Generates course pages, `docs/courses/index.md`, and `docs/courses/categories.md` from split state (`../build-data/state/index.json` + `courses/*.json`; override with `BUILD_DATA_DIR` / `CONTENT_INDEX_PATH`)

### Data Files (External, not in git)
- **`../build-data/state/index.json`** + **`../build-data/state/courses/*.json`** (项目根目录): split build state — index contains course metadata, each course JSON contains file tree with file hashes
- `docs/courses/*.md` (index、categories、课程页、选课攻略) 由 `generate-structure.js` 在构建/开发前自动生成，已加入 `.gitignore`，不进入前端 git 仓库
- `docs/courses/images/` 为静态资源，保留在 git 中

**Do NOT edit generated files or manifest directly.** 内容更新在前端仓库之外完成：根目录 `npm run content:scan` 生成 `build-data/manifest.json`，前端构建时读取它生成页面。`course-info.json` 不再生成。

## Course Categories

Courses are organized into:
- `MR`: Major Require
- `ME`: Major Elective
- `FE`: Free Elective
- `GE`: General Education
- `UC`: University Core
- `Other`: Other Materials

## Important Technical Notes

1. **Folder Sorting**: Folders always appear before files, sorted alphabetically at all levels
2. **Case Sensitivity**: Category names use normalization - "Other" is converted to "other" internally
3. **Download URLs**: `generate-structure.js` uses relative paths `/file/` and `/folder/`, which Nginx proxies to the local download server (port 8787)
4. **Page Generation**: Course pages in `docs/courses/` are auto-generated from templates — do not edit directly
5. **Sidebar**: `config.js` reads course metadata from `manifest.json` (not `course-info.json`) and auto-generates the sidebar grouped by category, sorted by rank

## Content Updates

To update course content or metadata:
1. Modify files in the root `content/` directory (each course's `README.md` frontmatter holds metadata)
2. Run from the root directory:
   ```bash
   cd ~/CourseSharing
   npm run content:scan          # regenerate build-data/state/ (index + course JSONs)
   npm run content:prepackage    # regenerate prepacked ZIPs (requires zip command)
   cd frontend && npm run deploy # read build-data/manifest.json, generate pages, build
   ```
   Or run `cd admin && npm run dev` and use the admin panel's update button (runs the same pipeline via API).

Course content and build state live outside the frontend repository; content updates are built into `frontend/docs/courses/` from `build-data/state/`.
