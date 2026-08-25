export interface ProjectFeature {
  title: string;
  detail: string;
  doc: string;
}

export interface Project {
  id: string;
  sortOrder?: number;
  num?: string;
  title: string;
  subtitle?: string;
  description: string;
  longDescription?: string;
  overview?: string;
  detail?: string;
  category?: string;
  role?: string;
  period?: string;
  features?: ProjectFeature[] | string[];
  tags: string[];
  stack?: string[];
  thumbnailUrl?: string;
  imageUrl: string;
  link?: string;
  github?: string;
}

export interface BlogPost {
  id: string;
  sortOrder?: number;
  title: string;
  snippet: string;
  content?: string;
  date: string;
  readTime: string;
  category?: string;
  tag?: string;
  tagColor?: "indigo" | "teal" | "purple";
}

export interface DocNode {
  id: string;
  sortOrder?: number;
  title: string;
  isFolder?: boolean;
  children?: DocNode[];
  content?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  date: string;
  description: string;
  achievements: string[];
  techStack: string[];
}

export const experiences: Experience[] = [
  {
    id: "exp-1",
    company: "字节跳动 (ByteDance)",
    role: "后端研发工程师 (实习)",
    date: "2025.07 - 2026.01",
    description: "参与核心业务线的后端开发与重构工作，负责高并发场景下的接口优化与微服务治理。深入理解了大规模分布式系统的架构设计与容灾策略。",
    achievements: [
      "主导了某核心链路的重构，利用 Redis 缓存与异步队列，将接口 P99 响应时间降低 40%。",
      "设计并实现了一套轻量级的配置中心方案，支持动态下发与秒级生效，减少了 80% 的硬编码修改需求。",
      "编写并维护了完善的单元测试与集成测试，覆盖率提升至 85% 以上。"
    ],
    techStack: ["Golang", "Redis", "Kafka", "Thrift", "MySQL"]
  },
  {
    id: "exp-2",
    company: "腾讯 (Tencent)",
    role: "全栈开发工程师 (实习)",
    date: "2024.11 - 2025.05",
    description: "加入企业级 SaaS 产品团队，负责管理后台系统从 0 到 1 的开发与维护，同时参与部分 Node.js BFF 层的搭建。在跨团队协作中积累了丰富的敏捷开发经验。",
    achievements: [
      "基于 React 和 TypeScript 构建了复杂的表单与数据可视化看板，提升了运营人员 30% 的工作效率。",
      "搭建了 Node.js (Koa) 的 BFF 接入层，实现了接口的聚合与裁剪，优化了首屏加载性能。",
      "推动并落地了团队内前端工程化建设，引入 ESLint、Prettier 与自动化 CI/CD 流水线。"
    ],
    techStack: ["React", "TypeScript", "Node.js", "Koa", "Docker"]
  },
  {
    id: "exp-3",
    company: "某初创科技公司",
    role: "后端开发工程师 (兼职)",
    date: "2024.03 - 2024.09",
    description: "独立负责一款面向大学生的社交平台后端开发。从数据库设计、接口定义到服务器部署，经历了完整的项目生命周期。",
    achievements: [
      "设计并实现了基于 JWT 的单点登录与 RBAC 权限管理模块。",
      "利用 WebSocket 实现了实时聊天功能与消息推送机制。",
      "完成了从云服务器采购、环境配置、Nginx 反向代理到 HTTPS 证书配置的全套部署流程。"
    ],
    techStack: ["Java", "Spring Boot", "MySQL", "WebSocket", "Nginx"]
  }
];

export const skills = {
  frontend: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Framer Motion"],
  backend: ["Node.js", "Express", "PostgreSQL", "Redis", "GraphQL"],
  tools: ["Git", "Docker", "Figma", "Vercel", "AWS"],
};

export const projects: Project[] = [
  {
    id: "1",
    num: "01",
    title: "LinkRag",
    subtitle: "企业级 RAG 知识库系统",
    description: "让任何人都能把自己的文档变成可对话的知识库，覆盖文档接入、解析、分片、向量化、检索与问答生成的完整链路。",
    longDescription: "LinkRag 是一套企业级 RAG 系统，让任何人都能把自己的文档变成可对话的知识库。Python RAG 服务作为系统引擎，负责把复杂文档解析为结构化 Markdown，建立稠密、稀疏与全文三路索引，并基于真实召回内容生成有据可查的答案。",
    overview: "LinkRag 是一套企业级 RAG 系统，让任何人都能把自己的文档变成可对话的知识库——覆盖从文档接入、解析、分片、向量化、检索到问答生成的全链路能力。\n\nPython RAG 服务是整个系统的引擎：它把各种复杂格式的文档解析成结构化 Markdown，按语义切成可检索的知识单元，建立稠密、稀疏、全文三路索引；查询时多路并行召回、融合、重排，最终基于真正检索到的内容生成有据可查的答案。\n\n系统通过消息队列与 Java 业务端异步集成，并以 MySQL 作为唯一状态权威，在跨库场景下协调 Qdrant 与全文索引的最终一致性。",
    category: "Full Stack",
    role: "核心开发 / RAG 工程",
    period: "2026.03 - 至今",
    features: [
      { title: "AI 开发工作流", detail: "构建分层文档体系并封装 20+ Skill，以 BDD 串联需求分析、编码与 Review，减少上下文漂移。", doc: "https://linkrag.cn/blogs/3d16859aab6742fb9284f3a233adf61d" },
      { title: "结构化语义分片", detail: "通过结构边界粗分与 Embedding 连贯度精分，在保护结构化元素的同时提高语义完整性。", doc: "https://github.com/ql-link/LinkRag" },
      { title: "Java / Python 双端架构", detail: "基于幂等与双层 CAS 重试，以 MySQL 为唯一状态权威协调向量索引的最终一致性。", doc: "https://linkrag.cn/blogs/49289b03e58c4b80ab910a9ad078ed27" },
      { title: "DAG 流程编排引擎", detail: "通过声明式节点依赖解耦调度与业务逻辑，并利用断点续跑消除重试时的重复计算。", doc: "https://github.com/ql-link/LinkRag" },
      { title: "多路召回与融合", detail: "Dense、Sparse、BM25 三路并行召回，经统一融合与模型精排输出高相关 Top-K。", doc: "https://github.com/ql-link/LinkRag" },
      { title: "RAG 自动化质检", detail: "基于开源数据集与 LLM 反向合成构建测试集，用多维指标覆盖检索、重排与生成链路。", doc: "https://github.com/ql-link/LinkRag" },
    ],
    tags: ["Python", "Java", "Qdrant", "MySQL"],
    stack: ["Python", "Java", "MySQL", "Qdrant", "Elasticsearch", "Redis", "RabbitMQ", "Docker"],
    thumbnailUrl: "/assets/projects/linkrag-knowledge-convergence-v1.jpg",
    imageUrl: "/assets/projects/linkrag-knowledge-convergence-v1.jpg",
    link: "http://linkrag.cn/",
    github: "https://github.com/ql-link/LinkRag",
  },
  {
    id: "2",
    num: "02",
    title: "LinkResume",
    subtitle: "以简历编辑为核心，连接 AI 辅助与面试管理的求职工作台",
    description: "直接编辑简历，导入个人资料并由 AI 生成可修改内容，再把岗位、面试排期、记录与素材沉淀在同一个求职工作区。",
    longDescription: "LinkResume 首先是一款真正可直接编辑的简历编辑器：用户在接近最终交付效果的纸面上修改内容和排版，并完成版本保存与 PDF 导出。在此基础上，系统接入简历、项目材料与个人资料，由 AI 将分散信息整理为可编辑草稿；产品正在继续扩展面试日历、面试记录和素材关联，让求职准备从一份简历延伸为完整的个人求职工作台。",
    overview: "LinkResume 的第一核心是简历编辑。用户可以从空白模板或已有简历开始，直接在接近 A4 最终效果的页面上修改正文、图片、左右分栏、字体、字号、行距和页边距；编辑、预览、版本与 PDF 共享同一份内容和样式数据，用户始终掌握最终结果。\n\n第二核心是 AI 辅助。用户可以导入 Markdown、DOCX、PDF 简历，也可以把项目复盘、作品集和参考资料放入个人资料库。系统先完成文件解析和事实结构化，把散落信息转换成可继续编辑的简历草稿；后续会进一步围绕目标岗位和个人资料提供内容改写与优化建议，但所有修改仍由用户确认。\n\n第三条主线是面试管理。第一阶段聚焦面试排期、面试记录和素材关联等基础能力：面试作为强时间属性事件，使用接近苹果日程表的日历与时间轴呈现；用户可以创建、调整和回顾面试，并把准备材料关联到具体场次。基于这些基础数据，后续再建设提问动机溯源、回答优化建议和 Query 库沉淀等智能模块。",
    detail: `# LinkResume

先把简历真正编辑好，再让 AI 和面试数据成为求职过程中的长期上下文。

## LinkResume 是什么？

LinkResume 首先是一款**可以直接编辑简历的编辑器**。它不是只负责套模板的在线表单，也不是让 AI 一次生成后便无法控制的黑盒：用户可以在接近最终交付效果的纸面上直接修改正文、图片和左右分栏，调整字体、字号、行距与页边距，并随时预览、保存版本和导出 PDF。

编辑器之外，LinkResume 正在建立两层更长的用户价值：第一层是把已有简历、项目复盘和个人资料导入系统，由 AI 整理为可继续编辑的内容；第二层是围绕面试排期、面试记录和素材准备建立面试工作区。最终目标不是“再做一个简历网站”，而是让用户拥有一套持续积累、可回溯、可复用的个人求职上下文。

![LinkResume 产品首页，展示以简历为中心的求职工作台](/assets/projects/linkcv-product-overview.png)

## 主要功能

**1. 编辑器是第一主角——直接在简历纸面上修改内容**

LinkResume 把简历呈现在接近最终交付效果的 A4 纸面中，用户点进页面就能修改文字、图片和左右布局，不需要在“表单填写页”和“成品预览页”之间来回切换。编辑器支持字体、字号、行距、横纵页边距和纸张缩放，普通滚轮负责浏览，Command / Ctrl 加滚轮只调整预览比例，不改变最终 PDF 尺寸。

底层使用 ResumeDocumentV1 表达基础信息、经历、项目、技能和自定义章节，使用 ResumeStyleV1 保存模板与排版设置。当前编辑器保留 Markdown / Tiptap 的整页编辑体验，左右分栏是可识别的真实结构，而不是靠空格模拟。内容与样式分离后，编辑、预览、版本恢复、公开分享和 PDF 导出都围绕同一份数据工作。

![LinkResume 功能总览，包含 A4 简历编辑、版本管理、PDF 导出、JD 中心和 Chrome 插件](/assets/projects/linkcv-feature-overview.png)

**2. 资料不是附件——用 AI 把已有内容变成可编辑简历**

用户不必从空白页重新抄写经历。LinkResume 支持导入 Markdown、DOCX 和 PDF 简历，也提供个人资料库，用于集中保存 DOCX、PDF、Markdown、TXT 格式的项目复盘、作品集、历史简历和参考材料。资料库不是孤立网盘，而是后续 AI 编辑简历和准备面试时可持续调用的个人上下文。

当前 AI 链路先解决“把已有信息可靠变成草稿”：Markdown 直接规范化，DOCX 经安全校验和 Mammoth 转换，PDF 由 LinkParse 解析；统一文本经过章节识别后，结构化模型只提取原文明示的事实，不虚构经历和数字，最终生成可继续修改的语义简历。下一阶段会把目标 JD 与资料库上下文接入编辑过程，为具体段落提供改写、补充和取舍建议，但是否采用始终由用户决定。

**3. 面试是时间事件——用日历管理排期、记录与素材**

面试板块按两个阶段建设。第一阶段先把基础数据和前端体验做好：面试排期使用日历与纵向时间轴呈现，交互参考苹果日程表，让用户直观看到“哪一天、什么时间、哪家公司、哪一轮面试”；同时提供面试记录和素材关联，支持创建、查看、修改、删除、状态更新与场次回顾。

素材可以是岗位说明、公司信息、个人项目资料、准备笔记和面试后的复盘，并与具体面试场次关联。这个阶段以 CRUD、日历交互、筛选和状态反馈为主，技术复杂度有限，但它会为后续智能能力提供可靠数据基础。

第二阶段不会堆更多表单，而是利用已经沉淀的岗位、问题、回答和资料，建设**提问动机溯源、回答优化建议和 Query 库沉淀**。这部分需要检索、归因和质量评估，复杂度更高，属于后续迭代，不写成当前已经上线的能力。

**4. 每次修改都能回去——版本管理与 PDF 交付**

编辑器把自动保存串行化，每次成功后接续服务端返回的 lock_version。后端更新时要求“简历 ID、用户 ID、基础版本”同时匹配，并在同一条 SQL 中递增版本号；若页面持有旧快照，更新会失败而不是静默覆盖更新内容。

历史版本与当前草稿分开保存。用户可以主动保存关键节点，查看不可变版本列表并恢复任意版本；恢复前先保护未提交草稿，再在版本链上追加一次恢复记录。PDF 提供标准 A4 自动分页和连续单页两种模式，导出时等待字体与图片完成，并保留简历中的可点击链接。

**5. 岗位不是浏览器书签——JD 中心与 Chrome 插件闭环**

JD 中心支持岗位创建、搜索、活动与归档范围、详情查看、编辑、恢复和受控删除。来源字段保持只读，重复来源不会直接覆盖，而是由后端返回允许的恢复或更新动作，并携带 lock_version 完成并发保护。

Chrome MV3 插件只处理用户当前打开的 BOSS 直聘详情页或列表右侧已选中的详情面板。内容脚本使用窄选择器识别岗位、公司、薪资、地点、经验、学历和正文，排除推荐列表与岗位卡片噪声；弹窗提供可编辑预览，用户确认后才调用 LinkResume 导入接口。插件不后台轮询、不批量抓取、不保存 Cookie、密码或 API Key，也不替用户自动投递。

**6. 产品体验之下——可靠的数据与任务链路**

项目采用 React Web、Chrome MV3 插件、FastAPI 后端和独立 Worker 的 Monorepo 架构。MySQL 保存简历、版本、JD 和用户数据，Redis 保存可撤销会话与任务幂等状态，MinIO 保存用户私有文件，RabbitMQ 承载耗时的简历导入任务。

导入接口使用 Idempotency-Key、任务状态机和用户级并发限制防止重复创建；只有解析、AI 结构化和领域校验全部成功后才生成正式简历，失败不会留下半成品。登录态使用 HttpOnly Cookie，私有资源按用户与简历隔离并校验所有权，分享链接支持可见性、有效期与主动撤销。

**7. 让 AI 协作可重复——方案、实现与质量门禁**

LinkResume 在仓库内维护 20 个可复用 Skill，把需求分流、决策盘问、方案生成、契约影响分析、数据库迁移、实现、测试、代码审查、人工验收和分支交付串成一条受约束的 AI 开发流程。每个阶段只读取必要上下文，并把关键决策沉淀为可检查的方案与验收契约，降低长周期开发中的上下文漂移。

统一质量命令同时检查 AI 链接、长期文档、运行时契约、TypeScript、Web 与插件构建、Python 包构建以及三端测试。模型可以参与实现，但业务边界、数据真值、迁移安全和最终验收始终由明确规则约束。

## 架构导览

| 模块 | 技术 | 职责 |
| --- | --- | --- |
| Web | React 19、TypeScript、Vite | 简历编辑器、资料库、预览导出、版本、JD，以及后续面试日历 |
| Browser Extension | WXT、React、Chrome MV3 | 读取当前 BOSS 岗位、展示确认预览、提交结构化采集字段 |
| Backend | FastAPI、SQLAlchemy、Alembic | 鉴权、简历、版本、模板、JD、分享、资源与审计接口 |
| Import Worker | Python、RabbitMQ | 消费导入任务，完成文件转换、结构化提取与原子落库 |
| Data & Assets | MySQL、Redis、MinIO | 业务真值、可撤销会话与幂等状态、用户私有图片和源文件 |

AI 简历导入的主链路是：**上传与格式校验 → 异步任务发布 → Markdown / DOCX / PDF 分路解析 → 统一 Markdown → 章节 IR → 受约束的事实提取 → ResumeDocumentV1 校验 → 可编辑草稿与初始版本原子落库**。

## 产品边界

LinkResume 不把求职过程变成黑盒自动化。AI 负责整理资料、生成草稿和提供建议，编辑器负责把修改权交还给用户；岗位插件只读取当前页面并等待确认，面试智能模块也必须能说明建议来自哪条岗位要求、哪份资料或哪次历史记录。最终写什么、如何回答、何时分享和投递，始终由用户决定。
`,
    category: "Product Platform",
    role: "产品设计 / 全栈开发 / 架构设计",
    period: "持续开发",
    features: [
      { title: "直接编辑简历", detail: "在接近最终交付效果的 A4 纸面上修改文字、图片、左右布局和排版设置，编辑、预览与导出共享同一份数据。", doc: "https://github.com/ql-link/LinkCV/blob/master/apps/web/src/features/workbench/ResumeWorkbench.tsx" },
      { title: "AI 辅助资料到简历", detail: "导入简历与个人资料，经格式解析、事实结构化和领域校验生成可继续编辑的草稿，并为后续内容优化建立个人上下文。", doc: "https://github.com/ql-link/LinkCV/blob/master/apps/backend/src/linkcv/services/resume_import_service.py" },
      { title: "面试排期与记录", detail: "以日历和时间轴管理面试场次、状态、记录与准备素材；后续在基础数据上建设动机溯源、回答建议和 Query 库。", doc: "https://github.com/ql-link/LinkCV" },
      { title: "版本与 PDF 交付", detail: "自动保存使用乐观锁，历史版本可以回溯恢复；PDF 支持标准 A4 分页和连续单页两种模式。", doc: "https://github.com/ql-link/LinkCV/blob/master/apps/web/src/features/preview/exportPdf.ts" },
      { title: "JD 中心与岗位采集", detail: "Chrome MV3 插件读取用户当前打开的 BOSS 岗位，经确认后导入 JD 中心，支持去重、归档与用户级隔离。", doc: "https://github.com/ql-link/LinkCV/blob/master/docs/internals/extension.md" },
      { title: "可靠的产品底座", detail: "异步任务、幂等状态、私有资源、可撤销会话和可控分享共同保证用户内容安全、可追踪、可恢复。", doc: "https://github.com/ql-link/LinkCV/blob/master/docs/internals/architecture.md" },
    ],
    tags: ["React", "FastAPI", "RabbitMQ", "MySQL"],
    stack: ["React 19", "TypeScript", "Vite", "FastAPI", "SQLAlchemy", "MySQL", "Redis", "RabbitMQ", "MinIO", "WXT"],
    thumbnailUrl: "/assets/projects/linkresume-career-workspace-v1.jpg",
    imageUrl: "/assets/projects/linkresume-career-workspace-v1.jpg",
    link: "https://linkresume.cn",
    github: "https://github.com/ql-link/LinkCV",
  },
  {
    id: "3",
    num: "03",
    title: "LinkCli",
    subtitle: "面向企业 Agent 的标准 MCP 聚合网关",
    description: "把多个标准 MCP 服务汇聚为一个受审核、可探活、可追溯的企业 Agent 工具入口，并从真实调用中沉淀轮次与 Query 线索。",
    longDescription: "LinkCli 是企业内部的标准 MCP 聚合网关。项目负责人登记 Streamable HTTP MCP 服务后，平台自动发现工具、生成不可变版本并执行风险审核与健康探测；只有已批准且探活成功的版本才会原子发布。外部 Agent 使用一个平台凭据访问统一入口，调用旁路则以 Outbox、租约和幂等事件保留可靠事实，将多次工具调用归集为可下钻的用户轮次，并为离线 Query 聚类和后续 Skill 建设提供结构化输入。",
    overview: "LinkCli 将多个标准 Streamable HTTP MCP 服务聚合到统一 /mcp 入口，负责工具发现、公开命名隔离、项目 Token 装配、错误映射和健康状态过滤。它不接管下游业务权限，而是在平台边界解决服务如何登记、审核、发布和被 Agent 稳定调用的问题。\n\n每次服务变更都会形成不可变候选版本。批准只代表获得发布资格，首次探活成功后才原子切换生效版本；输入输出结构删除或变化等高风险变更会在审核期间暂停对应工具，避免不兼容能力继续暴露。\n\n每次调用在访问下游前先写入可靠 Outbox，后台 Worker 通过租约和幂等事件归集轮次。系统分别保存生命周期、归因质量、结算状态与工具执行结果，并把完整轮次交给离线 Query 分析。当前 L3 聚类与候选生成基础已经实现，但 L2 到分析输入的自动适配仍是明确的接线边界，不描述为已经完全闭环。",
    detail: `# LinkCli

把分散的 MCP 服务接入一个可信入口，再把每次真实调用沉淀成可解释、可分析的 Agent 使用事实。

## LinkCli 是什么？

LinkCli 是一个面向企业内部 Agent 的**标准 MCP 聚合网关**。项目负责人不需要为每个 Agent 单独维护服务发现、Token 装配和工具列表，只需登记已有的 Streamable HTTP MCP 服务；平台会读取服务公开的工具定义，经过版本化、风险审核和健康检查后，以稳定的公开工具名发布到统一 /mcp 入口。

第一阶段刻意收紧边界：只接入标准 Streamable HTTP MCP，不执行命令行进程或任意脚本；平台凭据控制“能否进入统一网关”，项目 Token 只用于下游 MCP 认证，具体业务数据权限仍由项目服务负责。这样 LinkCli 专注于平台治理和可靠路由，不把所有项目的领域权限重新复制一遍。

## 主要能力

**1. 服务登记不是填一条 URL——先发现并冻结真实工具契约**

项目登记时，LinkCli 会连接目标 MCP 服务并调用标准工具发现能力，读取协议版本、工具名、描述以及输入输出结构。系统拒绝空工具名、重复工具名、非对象输入结构和平台保留字段冲突，避免一个不完整契约进入后续发布链路。

首次登记和每次变更都会生成不可变服务版本与工具版本。端点、协议、凭据指纹和工具定义经过规范化后计算摘要；相同定义不会重复造版本，发生变化则形成新的候选。项目 Token 使用独立密钥加密保存，明文不会进入公开目录或调用参数。

**2. 审核通过还不够——版本必须穿过发布与健康双闸门**

候选版本会与当前生效版本比较风险。工具删除、输入输出契约变化等不兼容修改会被标记为高风险，并在审核期间暂停受影响工具；未受影响的工具仍可继续服务。提交人不能审核自己的版本，可信项目免审能力默认关闭，拒绝时必须留下原因。

批准只意味着版本具备发布资格。系统会先对候选端点执行真实探活，成功后才在数据库事务中切换 active version、更新项目健康状态并恢复可用工具。健康结论过期、项目非 active 或工具被暂停时，它们不会继续出现在 Agent 看到的工具清单里。

**3. 一个入口不等于一个黑盒——路由、命名与凭据边界保持清晰**

外部 Agent 通过一个平台 Bearer 凭据访问 /mcp，列出全部已发布、健康且未暂停的工具。公开工具名使用“项目键 + 原始工具名”的命名空间，避免不同项目出现同名工具；调用时再解析回真实项目、版本和工具。

网关只在转发前解密对应项目 Token，并把它作为下游 MCP 的认证信息。平台凭据、终端用户身份、轮次元数据和用户原始问题不会混入业务参数；用于兼容统计的用户问题字段会在路由层剥离。错误也被映射为稳定的平台错误，不向调用方泄露内部异常细节。

**4. 先留下事实，再调用下游——可靠采集不能制造重复副作用**

每次工具调用在访问下游前先写入 mcp_call_outbox。若起始事实无法持久化，网关返回 COLLECTION_UNAVAILABLE，并且不会调用业务工具；一旦成功开始，下游工具始终只调用一次，平台不会为了补采统计而自动重试可能带副作用的业务操作。

调用完成后补齐结果摘要、稳定错误分类、完成时间和耗时。即使完成信息写入失败，也只把记录标记为 partial，而不是重新执行工具。后台 Worker 使用领取租约、事件 UUID 和结算版本实现幂等投递，失败记录按退避策略重试，超过上限后进入死信，由受控入口人工重放。

**5. 多次工具调用如何算作一轮——把时间、并行关系和归因质量分开保存**

适配后的宿主可以在同一轮调用中传递一致的 conversation id 与 turn id，得到可信的精确归因；没有宿主上下文时，LinkCli 使用调用凭据、可选传输会话和规范化问题指纹在空闲窗口内推断候选轮次。问题缺失或格式非法会在无法精确归因时阻断调用，短问题或模板问题则只记录质量信号。

轮次经历 collecting、grace 和 finalized 三个生命周期阶段。默认空闲五分钟后进入等待，一分钟后定稿；等待期间出现新调用会回到收集中。规范调用链按真实开始时间、持久接收顺序和事件 ID 排序，时间区间重叠的调用共享 parallelGroup，因此既能还原顺序，也不会把并发错误串成一条假链路。

系统把轮次生命周期、结算状态、归因质量和单次工具执行结果分别保存。“工具调用成功”只说明一次执行结果，不代表 Agent 最终回答正确；只有记录完整且归因为 trusted 或 inferred 的轮次才进入后续分析。

**6. 统计不只看调用次数——支持质量下钻、保留策略与死信处置**

React 控制台提供项目、工具、调用和轮次统计。普通成员只能查看自己负责项目的数据，审核人与运营者可以查看平台范围；调用明细可以下钻到质量信号、错误分类、耗时和规范调用链，只有运营者可以重放死信。

调用明细和用户问题默认保留 90 天，已投递的 L1 Outbox 默认保留 7 天，死信最多保留 90 天；长期保留的是轮次计数和不含参数值的规范调用链。统计保留可分析事实，同时限制敏感明细无限增长。

**7. 从调用事实走向 Query 与 Skill——离线分析不阻塞实时工具调用**

L3 不在 /mcp 实时请求中执行，也不从零散单次调用猜测用户意图。它只消费 L2 已结算的完整轮次，提取有序 Project / Module 路径，用本地确定性相似度归并 Query，并把查询、修改、删除等动作保留为同一类别下的不同场景。

调度器默认每五分钟读取最多 1000 条待分析输入，并使用 MySQL advisory lock 防止多个实例重复执行批次。单条失败只回滚当前输入，其余批次继续；达到样本量、用户数、时间跨度、完整度、内聚度和成功率门槛后，系统输出 new_skill、expand_skill 或 uncovered_demand 候选，交给后续 L4 处理。

当前代码已经具备分析输入、聚类、场景统计、覆盖缺口和候选 Outbox，但架构文档明确标注：L2 完整轮次到 mcp_analysis_input 的字段适配与自动消费仍需接通，L4 也负责后续生成或扩展 Skill。详情因此把它描述为“已完成分析基础，自动闭环仍在建设”，而不是伪装成全部上线。

## 架构导览

| 模块 | 技术 | 职责 |
| --- | --- | --- |
| Registry | TypeScript、MCP SDK、MySQL | 服务发现、不可变版本、风险分类、审核、探活与生效指针 |
| Gateway | MCP Streamable HTTP、Express | 平台凭据、统一工具清单、命名隔离、项目 Token 装配与调用路由 |
| Collection | MySQL Outbox、租约、幂等事件 | 调用事实、轮次归集、并行关系、结算、重试与死信 |
| Statistics | Express API、React、TanStack Query | 项目可见性、调用与轮次统计、问题下钻和受控处置 |
| Analysis | 定时批处理、确定性相似度 | Query 聚类、场景统计、覆盖缺口与 L4 候选 |
| Console & Auth | React、Vite、Argon2id、HttpOnly Cookie | 项目、版本、审核、凭据、用户和会话管理 |

实时主链路是：**平台凭据认证 → 可用目录解析 → 调用起点持久化 → 项目 Token 装配 → 下游 MCP 单次调用 → 结果补齐 → Outbox Worker 归集轮次**。

治理主链路是：**登记与工具发现 → 不可变候选版本 → 风险分类 → 人工审核 → 首次探活 → 原子切换生效版本 → 持续健康过滤**。

分析主链路是：**完整轮次输入 → Project / Module 路径提取 → Query 聚类 → 场景与覆盖缺口统计 → 候选 Outbox → 后续 L4 Skill 建设**。

## 关键工程取舍

- **数据库生效指针是发布真值。** 进程内目录和健康计数可以重建，但哪个版本在线由 MySQL 中的 active version 决定。
- **采集可靠性不能破坏业务幂等。** 起点写失败就不调用；完成写失败只标 partial，绝不自动重复执行业务工具。
- **完整轮次才有资格分析。** 生命周期、归因和执行结果分开建模，避免把“某次工具成功”误当成“整个 Agent 任务成功”。
- **实时网关与离线分析解耦。** 路由只承担认证、目录、采集和单次转发，Query 聚类在批处理里完成，避免增加 Agent 调用时延。

## 当前边界

LinkCli 目前只支持标准 Streamable HTTP MCP，不代理 stdio、命令行工具或任意脚本；第一阶段不提供项目级、工具级差异授权，所有有效平台凭据看到相同的可用工具目录，下游业务数据权限仍由各项目 MCP 决定。

健康连续计数和目录缓存在当前进程内，多实例部署需要稳定分配探活归属；可靠调用事实保存在 MySQL，但监控指标仍需外部系统采集。L3 的确定性字符相似度需要通过影子样本持续校准，L2 到 L3 的自动输入适配和 L4 Skill 生成也仍属于后续接线范围。
`,
    category: "Developer Infrastructure",
    role: "架构设计 / 平台工程",
    period: "持续开发",
    features: [
      { title: "统一 MCP 目录与路由", detail: "聚合标准 Streamable HTTP 服务，以项目命名空间隔离同名工具，并在调用时安全装配对应项目凭据。", doc: "https://github.com/ql-link/LinkCli/blob/dev/src/gateway/router.ts" },
      { title: "不可变版本与双闸发布", detail: "服务变更先形成候选版本并完成风险审核，只有批准且首次探活成功后才原子切换线上版本。", doc: "https://github.com/ql-link/LinkCli/blob/dev/src/registry/review-service.ts" },
      { title: "可靠调用事实", detail: "下游调用前持久化起点，使用 Outbox、租约、幂等事件、退避与死信保留完整事实，同时避免重复业务副作用。", doc: "https://github.com/ql-link/LinkCli/blob/dev/src/collection/worker.ts" },
      { title: "轮次归因与并行还原", detail: "组合宿主轮次元数据和兼容问题指纹，按真实时间与重叠区间结算规范调用链和 parallelGroup。", doc: "https://github.com/ql-link/LinkCli/blob/dev/src/collection/context.ts" },
      { title: "统计、质量与问题下钻", detail: "分别展示调用、工具、轮次、归因质量和错误明细，并按项目可见性控制查询与死信重放。", doc: "https://github.com/ql-link/LinkCli/blob/dev/src/statistics/service.ts" },
      { title: "离线 Query 分析基础", detail: "从完整轮次提取模块路径、聚类 Query、统计场景和覆盖缺口；自动输入适配与 L4 Skill 生成仍在建设。", doc: "https://github.com/ql-link/LinkCli/blob/dev/src/analysis/batch-service.ts" },
    ],
    tags: ["TypeScript", "MCP", "Express", "MySQL"],
    stack: ["TypeScript", "MCP SDK", "Express", "MySQL", "React", "Vite", "Vitest", "Docker"],
    thumbnailUrl: "/assets/projects/linkcli-trusted-gateway-v2.jpg",
    imageUrl: "/assets/projects/linkcli-trusted-gateway-v2.jpg",
    github: "https://github.com/ql-link/LinkCli",
  },
  {
    id: "jixu-systems",
    num: "04",
    title: "JIXU SYSTEMS",
    subtitle: "数据库驱动的个人作品集与知识内容系统",
    description: "把项目、博客、面经知识树和实践经历放进同一套轻量 CMS，让个人工程与长期学习沉淀可以持续编辑、组织和公开表达。",
    longDescription: "JIXU SYSTEMS 是一套面向个人长期维护的作品集与内容管理系统。对外，它把项目案例、技术文章、面经知识树和实践经历组织成克制清晰的个人工程主页；对内，它提供项目、博客、面经和经历的后台 CRUD、Markdown 编辑、图片上传与拖拽排序。React 前台与 Express API 共享同一服务进程，SQLite 保存内容真值，图片可以落在本地目录或阿里云 OSS，并通过轻量发布脚本部署到 Node.js、systemd 与 Nginx 环境。",
    overview: "JIXU SYSTEMS 不是一次性写死的静态作品集，而是一套由内容数据驱动的个人发布系统。项目、博客、面经和实践经历统一保存在 SQLite 中，通过同源 API 提供给首页、作品集、长文阅读和知识导航；代码内保留静态兜底数据，即使数据库暂时不可用，核心项目叙事仍可以展示。\n\n后台围绕一个人长期维护的真实习惯设计：项目支持封面、技术栈、能力证据和 Markdown 深度说明；文章与面经共用结构化 Markdown 阅读能力；面经目录支持文件夹、文档、拖拽排序与跨层移动；图片既能保存到本地 uploads，也能按环境切换到 OSS。\n\n运行方式保持轻量。开发环境由 Express 挂载 Vite middleware，生产环境由同一 Node 进程提供 API 和构建后的静态页面；发布脚本使用版本目录、共享数据目录和 current 软链接切换版本，再由 systemd 与 Nginx 承接进程和公网流量。",
    detail: `# JIXU SYSTEMS

让个人项目、技术写作和知识积累不再散落在代码、笔记与临时页面里，而是进入一套可以长期维护、持续发布的内容系统。

## JIXU SYSTEMS 是什么？

JIXU SYSTEMS 是一个**个人作品集网站与轻量内容管理系统**。公开侧负责表达：通过首页、项目案例、博客、面经知识库和实践经历，让访问者快速理解“做过什么、如何思考、沉淀了哪些知识”；管理侧负责维护：登录后台后可以新增、编辑、删除和排序项目、文章、面经节点与经历，不需要每次更新内容都修改组件代码。

项目的核心取舍是“为一个人长期使用而设计”。它没有引入独立数据库集群、复杂发布平台或多人审批流，而是使用 React、Express 和 SQLite 构成一个前后端同源应用，再通过 OSS、systemd 和 Nginx 补齐图片与生产运行能力。复杂度集中在内容结构、编辑体验、Markdown 渲染和资产生命周期，而不是堆叠基础设施。

## 主要能力

**1. 一份内容，多种公开表达——数据库驱动首页、案例、长文与知识导航**

SQLite 保存 projects、posts、docs 和 experiences 四类核心内容。前端 DataProvider 并行读取四组 API，把数据库项目映射为统一领域模型；项目列表、首页精选、详情页、博客和面经导航都消费同一份上下文，不需要为每个页面复制数据。

代码中仍保留静态项目与文章作为降级兜底。项目合并时按标题或项目编号识别同一项目：数据库内容存在时使用可编辑记录，缺失时保留代码中的基础案例。这让本地新功能可以先进入版本库，同时避免数据库请求失败时整个作品区变成空白。

**2. 项目详情不是一张宣传卡——把能力、决策和实现证据组织成案例**

每个项目可以维护编号、分类、周期、角色、摘要、完整背景、技术栈、功能证据、封面、仓库、在线地址和 Markdown 深度说明。详情页把这些内容分为 Context、System Evidence、Deep Dive 与 Stack 四层，既让非技术读者先理解问题，也让工程读者继续查看关键决策与代码证据。

首页使用可拖拽的 Coverflow 展示精选项目，归档页将全部项目组织为连续案例地图，详情页尾部再连接下一个项目。作品之间因此形成浏览路径，而不是彼此孤立的卡片集合。

**3. Markdown 是共同内容语言——文章、面经和项目说明共享一套阅读能力**

MarkdownRenderer 支持 GFM 表格与任务列表、数学公式与 KaTeX、代码高亮、受控原始 HTML、Mermaid 图示、标题锚点、链接复制和图片放大预览。渲染前先解析 Frontmatter 与正文，再通过 sanitize 规则限制可进入页面的 HTML 属性，兼顾表达力和内容安全。

文章和面经阅读页会从正文提取标题树，生成可展开目录，并提供上一篇、下一篇导航。项目 Deep Dive 复用相同渲染器，因此技术案例可以直接包含表格、架构图、公式和代码片段，不必再维护另一套富文本协议。

**4. 面经不是一批扁平文章——树形知识库可以移动、排序和持续生长**

面经数据使用文件夹与文档节点组成嵌套树。后端从 SQLite 的 parentId 与 sortOrder 递归组装目录；后台支持在同级拖拽排序，也支持把文档或整个文件夹移动到另一层级，并在事务内同时更新旧目录和新目录的顺序。

移动前会验证目标必须是文件夹，并阻止把文件夹移动到自身或后代节点中。删除文件夹会递归处理完整子树，公开阅读侧则自动展开当前文档路径，让深层知识仍然可定位。

**5. 后台编辑围绕真实写作动作——导入、粘贴、预览与结构编辑在同一处完成**

后台只允许预置管理员账号登录，注册接口关闭。项目、博客、面经和经历分别提供 CRUD 表单与排序入口；项目表单可以维护结构化功能证据和完整 Markdown 详情，文章与面经编辑器支持导入 Markdown 文件、粘贴图片和直接修改内容。

自定义 Markdown 编辑模型识别标题、引用、列表、有序列表和任务项的前缀。删除、回退、跨行替换与粘贴会保留正确的 Markdown 结构，Emoji 也按完整字符处理；标题树随正文变化增量更新，减少“看起来能编辑、实际一删就破坏语法”的问题。

**6. 图片不是孤立文件——本地与 OSS 共用引用和清理边界**

上传接口在 OSS 配置完整时把文件写入对象存储并返回公开 URL；配置缺失时退回本地 uploads 目录，保证开发环境不依赖云服务。Markdown 导入可以识别相对图片、Wiki 图片语法和 HTML img，并把配套文件上传后替换为稳定地址。

删除项目、文章或面经子树时，后端先从封面、摘要、正文和功能字段中提取受管图片引用，再重新扫描全库确认资源是否仍被其他内容使用。只有确定无人引用的本地文件或 OSS 对象才会删除，共享图片不会因为删除一篇文章而误伤。

**7. 生产部署保持轻量——代码版本可以替换，内容数据持续保留**

开发环境由 Express 挂载 Vite middleware，前端页面和 API 运行在同一个服务进程；生产构建同时生成 Vite 静态资源和打包后的 server.cjs。SQLite 与 uploads 都根据 process.cwd() 定位，因此运行进程必须来自正确项目目录，这也是本地排查旧数据或空数据时的关键检查点。

部署脚本先在本地构建，再把产物同步到服务器的新版本目录。data、uploads 和环境文件放在 shared 目录，通过软链接跨版本复用；current 链接切换后重启 systemd 服务，并检查、重载 Nginx，最后保留最近五个版本。这样代码发布与内容数据分离，低配置服务器也能保持可恢复的发布路径。

## 架构导览

| 模块 | 技术 | 职责 |
| --- | --- | --- |
| Public Web | React 19、React Router、motion | 首页、作品集、项目详情、博客、面经与实践经历 |
| Content Context | React Context、Fetch API | 并行加载数据库内容、领域映射、静态兜底与项目合并 |
| Markdown System | react-markdown、GFM、KaTeX、Mermaid | 长文渲染、目录、代码、公式、图示与媒体预览 |
| Admin CMS | React、TypeScript | 项目、文章、面经、经历管理，Markdown 编辑与树形排序 |
| Application Server | Express、JWT、Multer | 登录、内容 API、上传、生产静态资源与错误边界 |
| Data & Assets | SQLite、Local Uploads、Aliyun OSS | 内容真值、排序关系、图片文件与引用清理 |
| Delivery | Vite、esbuild、systemd、Nginx | 前后端构建、版本目录发布、进程守护与公网代理 |

公开读取链路是：**浏览器进入页面 → DataProvider 并行请求内容 API → SQLite 返回结构化数据 → 页面按项目、文章、面经或经历组织表达 → MarkdownRenderer 渲染深度内容**。

后台写入链路是：**管理员登录 → 表单或 Markdown 编辑器修改内容 → 受保护 API 写入 SQLite → 可选图片上传到本地或 OSS → 前台刷新后读取同一份内容**。

发布链路是：**本地构建 → 创建版本目录 → 同步产物 → 链接共享数据与上传目录 → 切换 current → 重启服务 → 检查并重载 Nginx → 清理旧版本**。

## 关键工程取舍

- **内容优先于页面硬编码。** 页面结构留在代码中，长期变化的项目、文章、面经和经历进入数据库与后台。
- **一个 Markdown 协议贯穿编辑和阅读。** 项目详情、博客与面经共享解析和渲染能力，减少内容迁移成本。
- **资产删除必须引用感知。** 先判断资源是否仍被全库引用，再执行不可恢复的本地或 OSS 删除。
- **轻量不等于没有恢复路径。** SQLite 和上传目录进入 shared，代码使用版本目录发布并保留最近版本。

## 当前边界

这个系统服务于个人内容维护，不提供多人协作、细粒度角色权限、草稿审批或复杂发布工作流。SQLite 适合当前单机、低并发场景，但不用于横向扩展；管理员登录使用七天 JWT，会话撤销和多设备治理仍较简单。

运行数据和上传目录由 process.cwd() 决定，并且通常不进入 Git，因此“端口正在监听”不代表它一定使用当前检出目录的数据。部署、迁移或多工作树开发时，必须同时确认进程目录、数据库完整性、API 数量和图片资源路径。
`,
    category: "Personal Content Platform",
    role: "产品设计 / 全栈开发 / 内容工程",
    period: "持续开发",
    features: [
      { title: "数据库驱动的内容聚合", detail: "项目、博客、面经和经历统一从 SQLite API 加载，并与静态兜底内容按项目身份安全合并。", doc: "https://github.com/jixua/personal-portfolio/blob/main/src/context/DataContext.tsx" },
      { title: "完整的项目案例叙事", detail: "用背景、能力证据、深度说明和技术栈组织项目详情，并通过首页 Coverflow 与案例归档建立连续浏览路径。", doc: "https://github.com/jixua/personal-portfolio/blob/main/src/pages/ProjectDetail.tsx" },
      { title: "统一 Markdown 阅读系统", detail: "支持 GFM、代码高亮、数学公式、Mermaid、标题目录、链接复制与图片放大，服务项目、博客和面经。", doc: "https://github.com/jixua/personal-portfolio/blob/main/src/components/MarkdownRenderer.tsx" },
      { title: "树形面经与实时编辑", detail: "文件夹和文档支持跨层移动、拖拽排序与循环校验，编辑器在删除、粘贴和跨行修改时保护 Markdown 结构。", doc: "https://github.com/jixua/personal-portfolio/blob/main/src/pages/admin/DocsTree.tsx" },
      { title: "引用感知的图片生命周期", detail: "图片可以写入本地目录或 OSS；删除内容时扫描全库引用，只清理确定不再使用的受管资源。", doc: "https://github.com/jixua/personal-portfolio/blob/main/server.ts" },
      { title: "轻量可恢复的生产发布", detail: "前后端构建为同一 Node 应用，版本目录与共享数据分离，通过 systemd、Nginx 和最近五版保留完成发布。", doc: "https://github.com/jixua/personal-portfolio/blob/main/scripts/deploy-server.sh" },
    ],
    tags: ["React", "Express", "SQLite", "Markdown"],
    stack: ["React 19", "TypeScript", "Express", "SQLite", "Vite", "Markdown", "Aliyun OSS", "Nginx"],
    thumbnailUrl: "/assets/projects/jixu-systems-content-studio-v1.jpg",
    imageUrl: "/assets/projects/jixu-systems-content-studio-v1.jpg",
    link: "https://www.jixu.ink",
    github: "https://github.com/jixua/personal-portfolio",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "记录一次 Node.js 内存泄漏排查全过程",
    snippet: "在日常开发中，即使是简单的业务代码如果不注意作用域与闭包，也很容易引起内存泄漏。本文记录了借助 Heap Snapshot 定位问题根源的经验...",
    date: "2026年5月12日",
    readTime: "8 分钟阅读",
  },
  {
    id: "2",
    title: "浅谈 PostgreSQL 中索引的设计与优化指北",
    snippet: "数据库索引并非加得越多越好，不合理的索引反而会拖累写入性能。基于最近重构的一批慢查询业务代码，聊聊我在索引优化上的一点心得...",
    date: "2026年4月28日",
    readTime: "6 分钟阅读",
  },
  {
    id: "3",
    title: "实现可靠的异步任务队列机制",
    snippet: "在使用 Redis 做简单的任务队列时，经常会遇到任务重试与死信处理的挑战。这篇笔记总结了我们从 Redis 迁移到专用消息中间件的踩坑历程...",
    date: "2026年3月15日",
    readTime: "12 分钟阅读",
  },
];

export const knowledgeDocs: DocNode[] = [
  {
    id: "kb-1",
    title: "Java相关技术栈",
    isFolder: true,
    children: [
      {
        id: "kb-1-1",
        title: "Java基础面试篇",
        isFolder: true,
        children: [
          { id: "kb-doc-1", title: "面向对象的三大特征", content: "## 面向对象的三大特征\n\n封装、继承、多态。\n\n### 封装\n把客观事物封装成抽象的类..." },
          { id: "kb-doc-2", title: "重载与重写的区别", content: "## 重载与重写的区别\n\n1. **重载 (Overload)**: 发生在同一个类中，方法名相同，参数列表不同...\n2. **重写 (Override)**: 发生在父子类中，方法名、参数列表必须相同..." }
        ]
      },
      {
        id: "kb-1-2",
        title: "Java多线程篇",
        isFolder: true,
        children: [
          { id: "kb-doc-3", title: "多线程基础", content: "## 多线程基础\n\n线程的生命周期包括：新建、就绪、运行、阻塞、死亡。" },
          {
            id: "kb-1-2-1",
            title: "重要知识点",
            isFolder: true,
            children: [
              { id: "kb-doc-4", title: "AQS", content: "## AQS (AbstractQueuedSynchronizer)\n\nAQS 是用来构建锁或者其他同步器组件的重量级基础框架及整个JUC体系的基石。" },
              { id: "kb-doc-5", title: "ThreadLocal", content: "## ThreadLocal\n\nThreadLocal 提供线程局部变量。这些变量与正常的变量不同，因为每一个线程在访问 ThreadLocal 实例的时候都有自己的、独立初始化的变量副本。" }
            ]
          }
        ]
      },
      {
        id: "kb-1-3",
        title: "Java虚拟机篇",
        isFolder: true,
        children: [
          {
            id: "kb-1-3-1",
            title: "重要知识点",
            isFolder: true,
            children: [
              { id: "kb-doc-6", title: "Java运行数据区", content: "## Java运行数据区\n\n包含程序计数器、虚拟机栈、本地方法栈、堆、方法区。" },
              { id: "kb-doc-7", title: "Java内存模型", content: "## Java内存模型解决什么问题\n\n**什么是Java内存模型？**\n\nJava内存模型规定了所有的变量都存储在主内存中。每条线程还有自己的工作内存，线程的工作内存中保存了被该线程使用的变量的主内存副本拷贝...\n\n**volatile关键字**\n\n保证可见性、禁止指令重排序...\n\n**原子性、可见性与有序性**\n\n1. 原子性：一个操作或者多个操作要么全部执行并且执行的过程不会被任何因素打断，要么就都不执行。\n2. 可见性：当多个线程访问同一个变量时，一个线程修改了这个变量的值，其他线程能够立即看得到修改的值。\n3. 有序性：即程序执行的顺序按照代码的先后顺序执行。" },
              { id: "kb-doc-8", title: "垃圾回收机制", content: "## 垃圾回收机制\n\n如何判断对象可以回收？\n1. 引用计数法\n2. 可达性分析" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "kb-2",
    title: "数据库",
    isFolder: true,
    children: [
      { id: "kb-doc-9", title: "MySQL索引原理", content: "## MySQL索引原理\n\nInnoDB底层使用的是B+树..." },
      { id: "kb-doc-10", title: "事务的隔离级别", content: "## 事务的隔离级别\n\n1. 读未提交\n2. 读已提交\n3. 可重复读 (MySQL默认)\n4. 串行化" }
    ]
  },
  {
    id: "kb-3",
    title: "中间件",
    isFolder: true,
    children: [
      { id: "kb-doc-11", title: "Redis数据结构", content: "## Redis数据结构\n\nString, Hash, List, Set, ZSet..." }
    ]
  }
];
