import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_ROOT = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(FRONTEND_ROOT, 'docs');
const DEFAULT_DATA_DIR = path.resolve(FRONTEND_ROOT, '..', 'build-data');

function getDefaultIndexPath() {
  if (process.env.CONTENT_INDEX_PATH) return path.resolve(process.env.CONTENT_INDEX_PATH)
  const dataDir = path.resolve(process.env.BUILD_DATA_DIR || DEFAULT_DATA_DIR)
  return path.join(dataDir, 'state', 'index.json')
}

/**
 * 读取拆分后的 state 数据，并合并为页面生成脚本使用的内存结构。
 */
function loadSplitState(indexPath) {
  const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'))
  const stateDir = path.dirname(indexPath)
  const courses = {}

  for (const [slug, meta] of Object.entries(index.courses || {})) {
    const dataFile = meta.dataFile || `courses/${slug}.json`
    const coursePath = path.resolve(stateDir, dataFile)
    if (!fs.existsSync(coursePath)) {
      throw new Error(`课程状态文件不存在: ${coursePath}`)
    }
    const courseData = JSON.parse(fs.readFileSync(coursePath, 'utf8'))
    courses[slug] = {
      ...meta,
      ...courseData,
      name: courseData.name || meta.name || slug.replace(/-/g, ' '),
      comment: courseData.comment ?? meta.comment ?? ''
    }
  }

  return { ...index, courses }
}

// 保留文件列表（不会被清理的非课程 .md 文件）
const PRESERVED_FILES = new Set([
  'index.md',
  'categories.md',
  '选课攻略.md'
]);

// 可编辑站点页面的默认模板（仅当目标文件不存在时复制，不覆盖服务器上的已有内容）
const DEFAULT_SITE_PAGES = [
  { template: 'index.md', target: 'index.md' },
  { template: 'guide.md', target: 'guide/index.md' },
  { template: 'contribute.md', target: 'contribute/index.md' },
  { template: 'thanks.md', target: 'thanks/index.md' }
];

function ensureDefaultSitePages() {
  const pagesTemplateDir = path.join(DOCS_DIR, '.vitepress', 'templates', 'pages');
  for (const { template, target } of DEFAULT_SITE_PAGES) {
    const targetPath = path.join(DOCS_DIR, target);
    if (fs.existsSync(targetPath)) continue;
    const templatePath = path.join(pagesTemplateDir, template);
    if (!fs.existsSync(templatePath)) continue;
    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.copyFileSync(templatePath, targetPath);
    console.log(`Created missing site page from template: ${target}`);
  }
}

// 下载路径前缀（运行时由前端组件替换为正确的 host:port）
const FILE_PREFIX = '/file/';
const FOLDER_PREFIX = '/folder/';

// 分类映射
const categoryMap = {
  'MR': 'Major Require',
  'ME': 'Major Elective',
  'FE': 'Free Elective',
  'GE': 'General Education',
  'UC': 'University Core',
  'Other': 'Other Materials'
};

/**
 * 从树形 manifest 构建前端使用的目录结构
 * @param {Object} manifest - 树形 manifest（包含 courses 字段）
 * @param {string} courseName - 课程目录名
 * @returns {Array} 目录结构数组
 */
function manifestToJson(manifest, courseName) {
  const courseNode = manifest.courses[courseName];
  if (!courseNode || !courseNode.children) return [];

  return buildTreeNodes(courseNode.children, courseName, '');
}

/**
 * 递归将树节点转换为前端格式
 */
function buildTreeNodes(children, courseName, parentPath) {
  const result = [];

  // 分离文件夹和文件
  const folders = [];
  const files = [];

  for (const [name, node] of Object.entries(children)) {
    if (node.type === 'folder') {
      folders.push({ name, node });
    } else if (node.type === 'file') {
      files.push({ name, node });
    }
  }

  // 文件夹优先，各自按名称排序
  folders.sort((a, b) => a.name.localeCompare(b.name));
  files.sort((a, b) => a.name.localeCompare(b.name));

  // 处理文件夹
  for (const { name, node } of folders) {
    const folderPath = parentPath ? `${parentPath}/${name}` : name;
    const fullPath = `${courseName}/${folderPath}`;

    const folderEntry = {
      name,
      type: 'directory',
      isOpen: false,
      children: buildTreeNodes(node.children, courseName, folderPath)
    };

    // 如果有预打包或包含文件，添加下载链接
    if (node.prepackage || hasAnyFiles(node)) {
      const encodedPath = fullPath.split('/').map(encodeURIComponent).join('/');
      folderEntry.downloadUrl = `${FOLDER_PREFIX}${encodedPath}`;
      folderEntry.downloadText = `下载整个 ${name} 文件夹 (ZIP格式)`;
    }

    result.push(folderEntry);
  }

  // 处理文件
  for (const { name, node } of files) {
    const filePath = parentPath ? `${parentPath}/${name}` : name;
    const fullPath = `${courseName}/${filePath}`;
    const encodedPath = fullPath.split('/').map(encodeURIComponent).join('/');

    result.push({
      name,
      type: 'file',
      downloadUrl: `${FILE_PREFIX}${encodedPath}`,
      downloadText: `下载 ${name}`
    });
  }

  return result;
}

/**
 * 检查文件夹节点是否包含任何文件
 */
function hasAnyFiles(node) {
  if (node.type === 'file') return true;
  if (node.type === 'folder') {
    for (const [, child] of Object.entries(node.children || {})) {
      if (hasAnyFiles(child)) return true;
    }
  }
  return false;
}

/**
 * 将目录结构写入 markdown 文件
 * @param {Array} structure - 目录结构数组（每个元素包含 name, children）
 * @param {string} outputPath - 输出目录路径
 * @param {string} templatePath - 模板文件路径
 * @param {Object} manifest - 树形 manifest
 */
function writeMarkdown(structure, outputPath, templatePath, manifest) {
  const templateContent = fs.readFileSync(templatePath, 'utf8');

  if (!fs.existsSync(outputPath)) {
    fs.mkdirSync(outputPath, { recursive: true });
  }

  for (const course of structure) {
    const courseData = manifest.courses[course.name] || {};
    const courseTitle = courseData.name || course.name.replace(/-/g, ' ');
    const courseComment = courseData.comment || '';
    const courseStructure = course.children || [];
    const encodedCourseName = encodeURIComponent(course.name);
    const courseDownloadUrl = `${FOLDER_PREFIX}${encodedCourseName}`;

    const renderedContent = templateContent
      .replace(/{{ course_title }}/g, courseTitle)
      .replace(/{{ course_comment }}/g, courseComment)
      .replace(/{{ course_structure }}/g, JSON.stringify(courseStructure, null, 2))
      .replace(/{{ course_download_url }}/g, courseDownloadUrl);

    const courseOutputPath = path.join(outputPath, `${course.name}.md`);
    fs.writeFileSync(courseOutputPath, renderedContent);
    console.log(`Generated: ${course.name}.md (${courseStructure.length} 个文件夹/文件)`);
  }
}

/**
 * 生成课程列表页面
 */
function generateCoursesListPage(allCourses, coursesByCategory, outputDir) {
  let content = `# 课程列表\n\n`;
  content += `共收录 **${allCourses.length}** 门课程\n\n`;
  content += `| 课程名称 | 课程代码 | 分类 | 文件数量 |\n`;
  content += `|----------|----------|------|----------|\n`;

  Object.keys(categoryMap).forEach(category => {
    const courses = coursesByCategory[category] || [];
    if (courses.length === 0) return;

    courses.forEach(course => {
      const courseSlug = course.path.replace(/ /g, '-');
      content += `| [${course.title}](${courseSlug}.md) | ${course.code} | ${categoryMap[category] || category} | ${course.files} |\n`;
    });
  });

  const outputPath = path.join(outputDir, 'index.md');
  fs.writeFileSync(outputPath, content);
  console.log('Generated courses list page');
}

/**
 * 生成分类索引页面
 */
function generateCategoryIndexPage(coursesByCategory, outputDir) {
  const categoriesDir = outputDir;
  if (!fs.existsSync(categoriesDir)) {
    fs.mkdirSync(categoriesDir, { recursive: true });
  }

  let content = `# 课程分类\n\n`;
  content += `以下是按分类组织的课程列表：\n\n`;

  Object.keys(categoryMap).forEach(category => {
    const courses = coursesByCategory[category] || [];
    if (courses.length === 0) return;

    const categoryName = categoryMap[category] || category;
    content += `## ${categoryName} (${courses.length})\n\n`;

    courses.forEach(course => {
      const courseSlug = course.path.replace(/ /g, '-');
      content += `- **[${course.title}](../courses/${courseSlug}.md)**`;

      if (course.code && course.code.trim() !== '' && course.code.trim() !== '-') {
        content += ` - ${course.code}`;
      }

      content += ` (${course.files} 个文件)\n`;
    });

    content += `\n`;
  });

  const outputPath = path.join(categoriesDir, 'categories.md');
  fs.writeFileSync(outputPath, content);
  console.log('Generated category index page');
}

/**
 * 从 manifest 中读取课程元数据
 * @param {Object} manifest - 树形 manifest
 * @returns {{ allCourses: Array, coursesByCategory: Object }}
 */
function readCourseMetadata(manifest) {
  const allCourses = [];
  const coursesByCategory = {};

  for (const [courseName, courseData] of Object.entries(manifest.courses || {})) {
    const category = courseData.category || 'Other';

    const courseInfo = {
      path: courseName,
      title: courseData.name || courseName.replace(/-/g, ' '),
      code: courseData.code || '',
      category,
      rank: courseData.rank || '0',
      files: courseData.files || 0,
      comment: courseData.comment || ''
    };

    allCourses.push(courseInfo);

    if (!coursesByCategory[category]) {
      coursesByCategory[category] = [];
    }
    coursesByCategory[category].push(courseInfo);
  }

  // 排序
  allCourses.sort((a, b) => {
    const rankA = a.rank ? a.rank.toString().split('.').map(Number) : [0];
    const rankB = b.rank ? b.rank.toString().split('.').map(Number) : [0];
    for (let i = 0; i < Math.max(rankA.length, rankB.length); i++) {
      const partA = rankA[i] || 0;
      const partB = rankB[i] || 0;
      if (partA !== partB) return partA - partB;
    }
    return 0;
  });

  Object.keys(coursesByCategory).forEach(category => {
    coursesByCategory[category].sort((a, b) => {
      const rankA = a.rank ? a.rank.toString().split('.').map(Number) : [0];
      const rankB = b.rank ? b.rank.toString().split('.').map(Number) : [0];
      for (let i = 0; i < Math.max(rankA.length, rankB.length); i++) {
        const partA = rankA[i] || 0;
        const partB = rankB[i] || 0;
        if (partA !== partB) return partA - partB;
      }
      return 0;
    });
  });

  return { allCourses, coursesByCategory };
}

/**
 * 清理过时的课程 markdown 文件
 * 删除在 manifest 中已不存在的课程对应的 .md 文件
 * @param {string} outputDir - courses 输出目录
 * @param {Object} manifest - 树形 manifest
 */
function cleanStaleCourseFiles(outputDir, manifest) {
  const expectedFiles = new Set(
    Object.keys(manifest.courses || {}).map(name => `${name}.md`)
  );
  PRESERVED_FILES.forEach(f => expectedFiles.add(f));

  const existingFiles = fs.readdirSync(outputDir).filter(f => f.endsWith('.md'));

  for (const file of existingFiles) {
    if (!expectedFiles.has(file)) {
      const filePath = path.join(outputDir, file);
      fs.unlinkSync(filePath);
      console.log(`Deleted stale course file: ${file}`);
    }
  }
}

/**
 * 解析命令行参数
 */
function parseArgs(argv = process.argv.slice(2)) {
  const options = {
    manifestPath: getDefaultIndexPath(),
    outputDir: process.env.GENERATED_COURSES_DIR || path.join(DOCS_DIR, 'courses'),
    templatePath: path.join(DOCS_DIR, '.vitepress', 'templates', 'course_template.md')
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if ((arg === '--manifest' || arg === '--index') && i + 1 < argv.length) {
      options.manifestPath = path.resolve(argv[++i]);
    } else if (arg === '--data-dir' && i + 1 < argv.length) {
      options.manifestPath = path.join(path.resolve(argv[++i]), 'state', 'index.json');
    } else if (arg === '--output-dir' && i + 1 < argv.length) {
      options.outputDir = path.resolve(argv[++i]);
    }
  }

  options.manifestPath = path.resolve(options.manifestPath);
  options.outputDir = path.resolve(options.outputDir);
  options.templatePath = path.resolve(options.templatePath);
  return options;
}

/**
 * 主函数
 */
async function main(options = parseArgs()) {
  console.log('Starting generation process...');

  const { manifestPath, outputDir, templatePath } = options;
  console.log(`State index: ${manifestPath}`);
  console.log(`课程页面输出目录: ${outputDir}`);

  if (!fs.existsSync(manifestPath)) {
    console.error(`State index 不存在: ${manifestPath}`);
    console.error('请先在项目根目录运行 npm run content:scan，或通过 BUILD_DATA_DIR / CONTENT_INDEX_PATH / --manifest 指定路径');
    process.exit(1);
  }

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  ensureDefaultSitePages();

  try {
    // 1. 读取拆分的 state（index + 单课程 JSON）
    console.log('Reading state index and course files...');
    const manifest = loadSplitState(manifestPath);

    // 2. 为每个课程生成目录结构
    console.log('Generating directory structure...');
    const structureList = [];

    for (const courseName of Object.keys(manifest.courses || {})) {
      const courseStructure = manifestToJson(manifest, courseName);
      structureList.push({
        name: courseName,
        type: 'directory',
        isOpen: false,
        children: courseStructure
      });
    }

    // 3. 生成课程页面（使用模板）
    console.log('Generating course pages from template...');
    writeMarkdown(structureList, outputDir, templatePath, manifest);

    // 4. 从 manifest 读取课程元数据
    console.log('Reading course metadata from state...');
    const { allCourses, coursesByCategory } = readCourseMetadata(manifest);

    // 5. 生成课程列表页面
    console.log('Generating courses list page...');
    generateCoursesListPage(allCourses, coursesByCategory, outputDir);

    // 6. 生成分类索引页面
    console.log('Generating category index page...');
    generateCategoryIndexPage(coursesByCategory, outputDir);

    // 7. 清理过时的课程文件
    console.log('Cleaning stale course files...');
    cleanStaleCourseFiles(outputDir, manifest);

    console.log(`\nGeneration completed successfully!`);
    console.log(`- Generated ${structureList.length} course pages from template`);
    console.log(`- Processed ${allCourses.length} courses from state`);
    console.log(`- Generated courses list page: ${path.join(outputDir, 'index.md')}`);
    console.log(`- Generated category index page: ${path.join(outputDir, 'categories.md')}`);

  } catch (error) {
    console.error('Error during generation:', error);
    process.exit(1);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}

export {
  parseArgs,
  loadSplitState,
  manifestToJson,
  buildTreeNodes,
  writeMarkdown,
  generateCoursesListPage,
  generateCategoryIndexPage,
  readCourseMetadata,
  cleanStaleCourseFiles
};
