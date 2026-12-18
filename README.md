# AI DIY · 人工智能全领域原始资料索引

用浏览器直接打开 [index.html](index.html) 即可离线浏览全站结构、目录、筛选、搜索与主题切换；外部课程、教材、论文、文档、代码仓库与报告链接需联网访问。

本站面向系统构建 AI 全行业知识体系与全局视野的自学者，采用**原始索引优先、减少讲解与拆分**的编排方式：不设强制学习顺序，不堆砌二次解读与自拟习题，而是按 7 大领域、32 篇主题直达高质量一手公开源。

## 导航入口

- [知识地图](read/atlas.html)：按 7 大领域纵览 32 篇主题范围与核心议题标签。
- [专题视角与依赖图谱](read/routes.html)：提供 6 条非强制的专题与角色切入视角（含 AI 负责人全局视野）及全站前置知识参照表。
- [全站资源索引](read/catalog.html)：汇集全部 32 篇原始资料，支持按领域、8 类资源类型、中/英语言与关键词即时组合筛选。
- **自动聚合分类索引**（与 32 篇单一数据源同步生成）：[教材与公开课](read/books.html)、[论文与技术报告](read/papers.html)、[开源实现与代码](read/projects.html)、[基准与数据集](read/datasets.html)、[研究机构与行业报告](read/labs.html)。
- [工具链与算力入口](read/environment.html) 与 [中英文术语表](read/glossary.html)：速查开发算力入口与核心专业术语。

按 `/`、`⌘ K` 或 `Ctrl K` 打开全站搜索（支持检索篇名、议题、资源名、域名与术语），方向键切换，回车跳转，Esc 关闭。

## 本地预览

在项目根目录执行以下命令后访问 [本地首页](http://127.0.0.1:8123/)：

```sh
python3 scripts/preview.py
```

## 内容维护与构建

构建与校验仅依赖 Python 3.9+ 标准库。修改数据源后执行：

```sh
python3 scripts/build.py
python3 scripts/check.py
```

| 路径 | 用途 |
| --- | --- |
| `content/chapters/NN-slug.json` | 32 篇领域原始索引源，含 `id`、`slug`、`title`、`summary`、`requires`、`scope`、`sections`。 |
| `content/guide.json` | 7 大领域分组（`groups`）与 6 条跨篇专题视角（`tracks`）。 |
| `content/library.json` | 跨篇公共入口：`environment`、`labs` 与 `credits`。 |
| `content/glossary.tsv` | 中英文术语表，列依次为篇号、中文名、英文名与释义。 |
| `scripts/build.py` | 静态页面生成器与自动聚合索引构建脚本。 |
| `scripts/check.py` | Schema、枚举词表、反说教约束、内部链接、锚点与搜索目标自检脚本。 |
| `assets/` | 界面样式、主题与交互脚本、自适应双主题 SVG 及自动生成的搜索索引。 |
| `index.html`、`read/` | 静态构建产物，由内容源重新生成。 |

所有资源条目统一使用 8 类受控类型（`课程`、`教材`、`论文`、`文档`、`代码`、`文章`、`基准`、`报告`）与语言标识（`中`、`英`），并附简短客观元信息 `note`。同源课程、书籍与文档归并为单一官方总入口，里程碑论文、独立工程长文与基准规范保留独立条目。

目录构想受 [CS 自学指南](https://csdiy.wiki/) 启发，视觉与编辑排版参考 [Anthropic Research](https://www.anthropic.com/research)。根目录两份《AI 全领域学习资源目录》作为历史版本留存，构建流程不读取也不改写。
