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
    title: "LinkCV",
    subtitle: "连接岗位、内容与交付结果的智能简历工作台",
    description: "前后端分离的简历产品，覆盖在线编辑、实时预览、PDF 导出、文件结构化导入、历史版本与浏览器岗位采集。",
    longDescription: "LinkCV 是由 React Web、Chrome MV3 浏览器插件与 FastAPI 后端组成的 Monorepo。它将简历内容、排版样式、岗位信息与模型能力统一在一个可维护的产品工作流中。",
    overview: "LinkCV 以语义化简历文档与样式契约为核心，支持在线编辑、实时预览、A4 / 单页 PDF 导出、自动保存和历史版本管理。\n\nMarkdown 可直接导入；DOCX 与带文字层 PDF 经 LinkRag 转换为 Markdown，再通过结构化模型生成稳定的简历文档，失败时不创建半成品并补偿已上传对象。\n\n浏览器插件读取用户当前打开的 BOSS 直聘岗位详情，提供可编辑预览后导入 LinkCV；岗位清洗、来源去重、权限条件与数据库写入全部由 FastAPI 完成。",
    category: "Product Platform",
    role: "全栈开发 / 产品工程",
    period: "持续开发",
    features: [
      { title: "语义简历编辑器", detail: "内容与样式使用版本化契约表达，实现编辑、实时预览与 PDF 结果一致。", doc: "https://github.com/ql-link/LinkCV" },
      { title: "可靠版本管理", detail: "自动保存使用乐观锁，历史版本支持创建、恢复和显式清理，避免静默覆盖。", doc: "https://github.com/ql-link/LinkCV" },
      { title: "智能文件导入", detail: "Markdown、DOCX、PDF 经过解析与结构化流水线转为可编辑简历，异常路径可补偿。", doc: "https://github.com/ql-link/LinkCV" },
      { title: "岗位采集闭环", detail: "Chrome 插件采集 BOSS 岗位，FastAPI 完成清洗、去重、归档与用户级隔离。", doc: "https://github.com/ql-link/LinkCV" },
    ],
    tags: ["React", "TypeScript", "FastAPI", "MySQL"],
    stack: ["React", "TypeScript", "Vite", "FastAPI", "SQLAlchemy", "MySQL", "MinIO", "WXT"],
    thumbnailUrl: "/assets/projects/linkcv-career-workspace-v1.jpg",
    imageUrl: "/assets/projects/linkcv-career-workspace-v1.jpg",
    github: "https://github.com/ql-link/LinkCV",
  },
  {
    id: "3",
    num: "03",
    title: "LinkCli",
    subtitle: "面向企业 Agent 的标准 MCP 聚合网关",
    description: "统一登记 Streamable HTTP MCP 服务，完成工具发现、版本审核、健康探测、路由调用以及可追溯的轮次统计。",
    longDescription: "LinkCli 为企业内部 Agent 提供单一标准 MCP 入口。项目服务先经过发现、版本化、风险审核与健康检查，再以稳定的公开工具名发布；外部 Agent 只需一个平台凭据即可调用全部可用工具。",
    overview: "LinkCli 将多个标准 Streamable HTTP MCP 服务聚合到统一 `/mcp` 入口，负责工具发现、命名隔离、项目 Token 装配、错误映射和健康状态过滤。\n\n每次服务变更都会生成不可变候选版本；人工批准只表示具备发布资格，首次探活成功后才原子切换生效版本，高风险契约变更在审核期间暂停对应工具。\n\n调用前先持久化 Outbox，后台 Worker 以租约和幂等事件归集轮次。系统区分生命周期、归因质量与单次执行结果，并为统计、问题下钻和死信重放提供受控入口。",
    category: "Developer Infrastructure",
    role: "架构设计 / 平台工程",
    period: "持续开发",
    features: [
      { title: "统一 MCP 网关", detail: "以标准 Streamable HTTP 暴露聚合工具清单，并隔离项目工具命名与认证信息。", doc: "https://github.com/ql-link/LinkCli" },
      { title: "版本审核与探活发布", detail: "不可变候选版本经过风险审核和首次健康检查后，才原子切换为线上生效版本。", doc: "https://github.com/ql-link/LinkCli" },
      { title: "可靠调用采集", detail: "下游调用前持久化 Outbox，通过租约、幂等事件与死信机制保留完整事实。", doc: "https://github.com/ql-link/LinkCli" },
      { title: "轮次归因与统计", detail: "按 conversation、turn 与并行调用关系结算规范调用链，支持质量分析和问题下钻。", doc: "https://github.com/ql-link/LinkCli" },
    ],
    tags: ["TypeScript", "MCP", "Express", "MySQL"],
    stack: ["TypeScript", "MCP SDK", "Express", "MySQL", "React", "Vite", "Vitest", "Docker"],
    thumbnailUrl: "/assets/projects/linkcli-trusted-gateway-v1.jpg",
    imageUrl: "/assets/projects/linkcli-trusted-gateway-v1.jpg",
    github: "https://github.com/ql-link/LinkCli",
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
