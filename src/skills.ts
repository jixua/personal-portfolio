export type SkillCopy = {
  name: string;
  summary: string;
  description: string;
  category: string;
  status: string;
  purpose: string;
  triggers: string[];
  workflow: string[];
  outputs: string[];
};

export type SkillDefinition = {
  slug: string;
  image: string;
  featured?: boolean;
  compact?: boolean;
  stack: string[];
  source: string;
  en: SkillCopy;
  zh: SkillCopy;
};

const LINKCV_SKILLS = "/Users/jixu/Project/Agent/LinkCV/.ai/skills";

type WorkflowSkillInput = {
  slug: string;
  image: string;
  stack: string[];
  en: [name: string, summary: string, description: string, category: string, status: string, purpose: string];
  zh: [name: string, summary: string, description: string, category: string, status: string, purpose: string];
};

function workflowSkill({ slug, image, stack, en, zh }: WorkflowSkillInput): SkillDefinition {
  const toCopy = (copy: WorkflowSkillInput["en"] | WorkflowSkillInput["zh"], chinese: boolean): SkillCopy => ({
    name: copy[0],
    summary: copy[1],
    description: copy[2],
    category: copy[3],
    status: copy[4],
    purpose: copy[5],
    triggers: chinese
      ? ["任务进入该工程场景", "现有证据出现不一致", "交付需要明确的下一步"]
      : ["Work enters this engineering scenario", "Existing evidence becomes inconsistent", "Delivery needs an explicit next step"],
    workflow: chinese
      ? ["读取真实上下文与约束", "检查最小必要代码和证据", "执行该 Skill 的核心判断", "输出可复核结论与下一站"]
      : ["Read the real context and constraints", "Inspect the minimum necessary code and evidence", "Perform the Skill's core decision", "Return a reviewable result and next step"],
    outputs: chinese
      ? ["事实与影响范围", "可执行结论", "验证证据", "下一阶段入口"]
      : ["Facts and impact surface", "Actionable conclusion", "Verification evidence", "Next-stage entry"],
  });

  return {
    slug,
    source: `${LINKCV_SKILLS}/${slug}/SKILL.md`,
    image,
    stack,
    en: toCopy(en, false),
    zh: toCopy(zh, true),
  };
}

export const skillDefinitions: SkillDefinition[] = [
  {
    slug: "flow-router",
    source: `${LINKCV_SKILLS}/flow-router/SKILL.md`,
    image: "/assets/linkspec-skills/flow-router.webp",
    featured: true,
    stack: ["Issue", "Scope", "Risk", "Workflow"],
    en: {
      name: "Flow Router",
      summary: "Choose the only valid delivery path before implementation begins.",
      description: "LinkCV's delivery entry point. It reads the source issue, related product material, and the smallest necessary code surface, then routes work to direct implementation, solution-first delivery, or module planning.",
      category: "Workflow Entry",
      status: "Core",
      purpose: "Prevent high-impact changes from entering implementation with the wrong level of planning and control.",
      triggers: ["A feature, fix, refactor, migration, or configuration change has not been routed", "An implementation reveals a larger contract or data impact", "The team needs to decide whether a solution document is required"],
      workflow: ["Read the full source issue and related product material", "Inspect the minimum relevant code and tests", "Evaluate contract, data, permission, cross-client, and rollback risk", "Return one route and one next Skill"],
      outputs: ["Direct implementation", "Solution first", "Module planning", "Impact and unresolved assumptions"],
    },
    zh: {
      name: "交付路径分流",
      summary: "在编码开始前，为任务选择唯一正确的交付路径。",
      description: "LinkCV 研发链路的入口。读取来源 Issue、相关产品材料与最小必要代码面，将任务分流为直接实现、方案先行或模块规划。",
      category: "流程入口",
      status: "核心",
      purpose: "避免高影响改动在缺少必要规划和门禁的情况下直接进入实现。",
      triggers: ["功能、修复、重构、迁移或配置改动尚未分流", "实现中发现更大的契约或数据影响", "需要判断任务是否必须先写方案"],
      workflow: ["完整读取来源 Issue 与关联材料", "检查最小相关代码与测试", "评估契约、数据、权限、跨端与回滚风险", "输出唯一路径与下一站 Skill"],
      outputs: ["直接实现", "方案先行", "模块规划", "影响范围与未确认假设"],
    },
  },
  {
    slug: "solution-generator",
    source: `${LINKCV_SKILLS}/solution-generator/SKILL.md`,
    image: "/assets/linkspec-skills/solution-generator.webp",
    stack: ["Requirements", "Architecture", "Contracts", "Spec"],
    en: {
      name: "Solution Generator",
      summary: "Converge product requirements and technical design into one buildable solution.",
      description: "Creates LinkCV's single user-confirmed solution document: business scope, modules, flows, states, architecture trade-offs, data model, API contracts, file placement, and implementation order.",
      category: "Solution Design",
      status: "Core",
      purpose: "Make the business behavior understandable and the technical plan concrete enough to start implementation without downstream guessing.",
      triggers: ["Flow Router chooses solution-first delivery", "Business rules or technical trade-offs need confirmation", "A frozen solution needs revision after new evidence"],
      workflow: ["Initialize or recover the local specification", "Decompose the business capability and confirm product decisions", "Design architecture, data, interfaces, and file-level implementation", "Confirm the delivery path and freeze the solution"],
      outputs: ["Confirmed business scope", "Module and state design", "Technical trade-offs", "Frozen solution.md"],
    },
    zh: {
      name: "需求与方案生成",
      summary: "将产品需求与技术设计收敛为一份可直接开工的方案。",
      description: "生成 LinkCV 唯一需要用户确认的方案文档，覆盖业务范围、模块、流程、状态、架构取舍、数据模型、接口契约、文件落点与实施顺序。",
      category: "方案设计",
      status: "核心",
      purpose: "让业务行为足够易懂，同时让技术方案具体到下游无需猜测即可实施。",
      triggers: ["分流结果为方案先行", "业务规则或技术取舍需要确认", "新证据要求修订已冻结方案"],
      workflow: ["初始化或恢复本地规格", "拆分业务能力并确认产品决策", "设计架构、数据、接口与文件级实现", "确认后续路径并冻结方案"],
      outputs: ["确认后的业务范围", "模块与状态设计", "技术取舍", "冻结的 solution.md"],
    },
  },
  {
    slug: "acceptance-generator",
    source: `${LINKCV_SKILLS}/acceptance-generator/SKILL.md`,
    image: "/assets/linkspec-skills/acceptance-generator.webp",
    stack: ["Gherkin", "Behavior", "State", "Acceptance"],
    en: {
      name: "Acceptance Generator",
      summary: "Turn a frozen solution into observable, assertable behavior contracts.",
      description: "Expands confirmed LinkCV rules into Gherkin scenarios covering the main flow, permissions, validation, failure paths, boundaries, state transitions, persistence, retries, and regressions.",
      category: "Acceptance",
      status: "Contract",
      purpose: "Define what correct behavior looks like before implementation and tests begin, without reopening frozen product decisions.",
      triggers: ["A frozen solution selected acceptance-first delivery", "A behavior contract needs to be created or revised", "A state transition needs explicit valid and invalid scenarios"],
      workflow: ["Check the frozen solution and route", "Extract actors, rules, states, inputs, and results", "Write observable Gherkin scenarios", "Freeze the acceptance contract after coverage review"],
      outputs: ["Main-flow scenarios", "Permission and failure scenarios", "Boundary and idempotency coverage", "Frozen acceptance.feature"],
    },
    zh: {
      name: "验收契约生成",
      summary: "将冻结方案转化为可观察、可断言的行为契约。",
      description: "把 LinkCV 已确认规则展开为 Gherkin 场景，覆盖主流程、权限、校验、异常、边界、状态流转、持久化、重试与回归。",
      category: "验收契约",
      status: "契约",
      purpose: "在实现与测试开始前明确什么才算做对，同时不重新讨论已经冻结的产品决策。",
      triggers: ["冻结方案选择契约验收路径", "需要创建或修订行为契约", "状态流转需要明确合法与非法场景"],
      workflow: ["检查冻结方案与当前路径", "提取角色、规则、状态、输入与结果", "编写可观察的 Gherkin 场景", "审核覆盖后冻结验收契约"],
      outputs: ["主流程场景", "权限与异常场景", "边界与幂等覆盖", "冻结的 acceptance.feature"],
    },
  },
  {
    slug: "implementation-execution",
    source: `${LINKCV_SKILLS}/implementation-execution/SKILL.md`,
    image: "/assets/linkspec-skills/implementation-execution.webp",
    stack: ["React", "FastAPI", "MySQL", "Delivery"],
    en: {
      name: "Implementation Execution",
      summary: "Implement confirmed scope while keeping code, tests, contracts, and specifications aligned.",
      description: "Executes direct or solution-first LinkCV work, protects existing changes, implements in dependency order, records meaningful deviations, and hands completed code to validation and quality review.",
      category: "Implementation",
      status: "Execution",
      purpose: "Translate confirmed behavior and design into real code without silent scope expansion or contract drift.",
      triggers: ["Flow Router approved direct implementation", "A solution-first task passed its implementation gate", "A review finding returned to implementation for repair"],
      workflow: ["Verify the delivery path and working tree", "Read the target code, callers, contracts, and tests", "Implement the smallest verifiable units in dependency order", "Synchronize affected contracts and hand off to validation"],
      outputs: ["Production implementation", "Adjacent automated tests", "Synchronized contracts and docs", "Implementation deviation record when required"],
    },
    zh: {
      name: "实施执行",
      summary: "在确认范围内编码，并保持代码、测试、契约与规格一致。",
      description: "执行 LinkCV 的直接实现或方案先行任务，保护已有修改，按依赖顺序落地，记录必要偏差，并把完成代码交给验证和质量审查。",
      category: "代码实现",
      status: "执行",
      purpose: "把确认后的行为和设计落实为真实代码，避免静默扩张范围或产生契约漂移。",
      triggers: ["分流允许直接实现", "方案先行任务通过实施门禁", "审查问题返回实现阶段修复"],
      workflow: ["确认交付路径与工作区", "读取目标代码、调用方、契约和测试", "按依赖顺序实现最小可验证单元", "同步受影响契约并交给验证"],
      outputs: ["生产实现", "邻近自动化测试", "同步后的契约与文档", "必要时的实施偏差记录"],
    },
  },
  {
    slug: "test-authoring",
    source: `${LINKCV_SKILLS}/test-authoring/SKILL.md`,
    image: "/assets/linkspec-skills/test-authoring.webp",
    stack: ["Vitest", "RTL", "Pytest", "HTTPX"],
    en: {
      name: "Test Authoring",
      summary: "Write tests that fail when user-observable behavior or service contracts regress.",
      description: "Designs LinkCV React component tests and FastAPI unit or integration tests at the closest reliable behavior boundary, with controlled mocks and explicit uncovered end-to-end paths.",
      category: "Test Design",
      status: "Quality",
      purpose: "Create meaningful regression protection instead of tests that only confirm an internal function was called.",
      triggers: ["A feature needs dedicated unit or component coverage", "A backend path needs unit or integration tests", "Implementation requires non-trivial fixtures or mock boundaries"],
      workflow: ["Decompose success, failure, permission, boundary, and regression behavior", "Choose the closest valid test layer", "Write assertions before supporting fixtures", "Run the narrow tests and hand full execution to Run All Tests"],
      outputs: ["Frontend component tests", "Backend unit tests", "Backend integration tests", "Explicit manual-test gaps"],
    },
    zh: {
      name: "自动化测试编写",
      summary: "编写能在用户行为或服务契约回归时真正失败的测试。",
      description: "在最接近可靠行为的边界设计 LinkCV React 组件测试、FastAPI 单元测试与集成测试，并使用受控 Mock，明确自动化未覆盖的端到端路径。",
      category: "测试设计",
      status: "质量",
      purpose: "建立真正有用的回归保护，而不是只验证内部函数是否被调用。",
      triggers: ["功能需要独立单元或组件覆盖", "后端路径需要单元或集成测试", "实现需要复杂夹具或 Mock 边界"],
      workflow: ["拆分成功、失败、权限、边界与回归行为", "选择最接近行为的测试层级", "先写关键断言再补夹具", "运行窄测试并把完整执行交给全量验证"],
      outputs: ["前端组件测试", "后端单元测试", "后端集成测试", "明确的人工测试缺口"],
    },
  },
  {
    slug: "run-all-tests",
    source: `${LINKCV_SKILLS}/run-all-tests/SKILL.md`,
    image: "/assets/linkspec-skills/run-all-tests.webp",
    compact: true,
    stack: ["Typecheck", "Build", "Tests", "Evidence"],
    en: {
      name: "Run All Tests",
      summary: "Run validation matched to the real change surface and report truthful coverage.",
      description: "Selects LinkCV's narrow and full verification commands, distinguishes code failure from environment blockage, and records command-backed evidence without overstating untested behavior.",
      category: "Verification",
      status: "Gate",
      purpose: "Replace optimistic completion claims with actual commands, exit results, coverage boundaries, and reproducible evidence.",
      triggers: ["Implementation is ready for verification", "A failing command needs initial classification", "A change is preparing for quality review or PR"],
      workflow: ["Inspect the changed files and tests", "Choose the smallest discriminating checks", "Expand to the required repository-level gate", "Report results, failures, warnings, and untested areas"],
      outputs: ["Executed commands", "Pass, fail, or blocked conclusion", "Coverage summary", "Unverified behavior list"],
    },
    zh: {
      name: "全量测试与验证",
      summary: "按真实改动范围执行验证，并如实报告覆盖边界。",
      description: "选择 LinkCV 的窄检查与完整门禁，区分代码失败和环境阻塞，以真实命令证据汇报结果，不夸大未测试行为。",
      category: "验证门禁",
      status: "门禁",
      purpose: "用实际命令、退出结果、覆盖边界与可复现证据替代乐观的完成声明。",
      triggers: ["实现已准备验证", "失败命令需要初步分类", "改动准备进入质量审查或 PR"],
      workflow: ["检查改动文件与测试", "选择最小且有区分度的检查", "扩展到必要的仓库级门禁", "汇报结果、失败、警告与未覆盖区域"],
      outputs: ["实际执行命令", "通过、失败或阻塞结论", "覆盖摘要", "未验证行为清单"],
    },
  },
  {
    slug: "code-review-and-quality",
    source: `${LINKCV_SKILLS}/code-review-and-quality/SKILL.md`,
    image: "/assets/linkspec-skills/code-review-and-quality.webp",
    compact: true,
    stack: ["Correctness", "Security", "Contracts", "Risk"],
    en: {
      name: "Code Review & Quality",
      summary: "Review correctness, contracts, security, data, compatibility, and verification quality.",
      description: "LinkCV's final quality gate before release preparation. It reports actionable defects by impact and returns blocked work to the correct upstream Skill.",
      category: "Code Review",
      status: "Gate",
      purpose: "Decide whether the implementation is safe to approach PR based on evidence, not style preference or superficial test success.",
      triggers: ["Implementation and required verification are complete", "A user asks for a code review", "A change is preparing to enter the PR workflow"],
      workflow: ["Read the full diff, specifications, tests, and verification evidence", "Review scope, correctness, contracts, security, data, and maintainability", "Classify actionable findings by impact", "Pass the snapshot or return it to the correct upstream stage"],
      outputs: ["Actionable findings", "Release-readiness conclusion", "Verification assessment", "Residual risk"],
    },
    zh: {
      name: "代码审查与质量门禁",
      summary: "审查正确性、契约、安全、数据、兼容与验证质量。",
      description: "LinkCV 在发布准备前的最终质量门禁。按影响报告可执行缺陷，并把阻塞改动返回正确的上游 Skill。",
      category: "代码审查",
      status: "门禁",
      purpose: "基于证据判断实现是否可以接近 PR，而不是依据风格偏好或表面测试成功。",
      triggers: ["实现与必要验证已经完成", "用户请求代码审查", "改动准备进入 PR 工作流"],
      workflow: ["读取完整差异、规格、测试与验证证据", "审查范围、正确性、契约、安全、数据和可维护性", "按影响分级可执行问题", "放行快照或返回正确上游阶段"],
      outputs: ["可执行问题清单", "发布准备结论", "验证质量判断", "残余风险"],
    },
  },
  {
    slug: "branch-pr-workflow",
    source: `${LINKCV_SKILLS}/branch-pr-workflow/SKILL.md`,
    image: "/assets/linkspec-skills/branch-pr-workflow.webp",
    compact: true,
    stack: ["Git", "GitHub", "Branch", "Pull Request"],
    en: {
      name: "Branch & PR Workflow",
      summary: "Publish only reviewed changes through a scoped branch, commit, push, and PR.",
      description: "Protects LinkCV's shared branches, stages only task files, creates normalized Chinese commits, pushes an independent branch, and opens a Chinese PR against dev after all gates pass.",
      category: "Release",
      status: "Final",
      purpose: "Close the delivery loop without mixing unrelated work or bypassing shared-branch protection and release evidence.",
      triggers: ["The user explicitly requests a branch, commit, push, or PR", "Quality review has no blocking findings", "Verification and release-ready gates match the current code snapshot"],
      workflow: ["Inspect branch, worktree, commits, and complete diff", "Stage only the requested task files", "Create and verify a normalized commit", "Push an independent branch and open a PR against dev"],
      outputs: ["Scoped branch", "Chinese conventional commit", "Pushed remote branch", "Chinese pull request"],
    },
    zh: {
      name: "分支与 PR 工作流",
      summary: "只将已审查改动通过独立分支、提交、推送和 PR 发布。",
      description: "保护 LinkCV 共享分支，仅暂存任务文件，创建规范中文提交，推送独立分支，并在全部门禁通过后向 dev 创建中文 PR。",
      category: "发布收口",
      status: "终点",
      purpose: "在不混入无关修改、不绕过共享分支保护与发布证据的前提下闭合交付链路。",
      triggers: ["用户明确要求分支、提交、推送或 PR", "质量审查没有阻塞问题", "验证和发布门禁与当前代码快照一致"],
      workflow: ["检查分支、工作区、提交与完整差异", "只暂存当前任务文件", "创建并复核规范提交", "推送独立分支并向 dev 创建 PR"],
      outputs: ["范围明确的分支", "中文规范提交", "远端独立分支", "中文 Pull Request"],
    },
  },
  workflowSkill({
    slug: "module-planning",
    image: "/assets/figma-home/tidal-memory/tidal-memory-pixel-oil-v1.webp",
    stack: ["Discovery", "Product", "Architecture", "Lark"],
    en: ["Module Planning", "Converge a module before it becomes a solution or code.", "Investigates real repository facts and product assumptions, then closes high-impact decisions before downstream design begins.", "Product Planning", "Upstream", "Keep an entire module from entering delivery with unresolved business foundations."],
    zh: ["模块规划", "在进入方案或代码前，先收敛完整模块。", "基于真实仓库与产品材料调查事实，逐项收敛高影响决策，再交给下游方案设计。", "模块规划", "上游", "避免整个模块带着未解决的业务前提进入交付。"],
  }),
  workflowSkill({
    slug: "decision-grilling",
    image: "/assets/figma-home/quiet-signal/quiet-signal-anime-v1.webp",
    stack: ["Decision", "Trade-off", "Risk", "Evidence"],
    en: ["Decision Grilling", "Pressure-test one real decision branch at a time.", "Questions blocking choices in dependency order and makes the recommended answer and its impact explicit.", "Decision Gate", "Focused", "Turn hidden assumptions into decisions the team can defend."],
    zh: ["决策盘问", "沿依赖顺序，逐项压力测试真实决策。", "一次处理一个阻塞性选择，明确推荐答案、影响与是否需要重新规划。", "决策门禁", "聚焦", "把隐藏假设转化为团队能够解释和承担的决策。"],
  }),
  workflowSkill({
    slug: "contract-guard",
    image: "/assets/figma-home/signal-architect/signal-architect-default-v1.webp",
    stack: ["API", "Compatibility", "Data", "Security"],
    en: ["Contract Guard", "Expose compatibility impact before a shared contract changes.", "Analyzes structure, semantics, consumers, data, permissions, and deployment impact across public contracts.", "Contract Analysis", "Guard", "Prevent local edits from silently breaking downstream consumers."],
    zh: ["契约影响分析", "在公共契约变化前，显式暴露兼容性影响。", "分析结构、语义、消费方、数据、权限与部署影响，形成必须同步的清单。", "契约分析", "守卫", "避免局部修改静默破坏下游消费方。"],
  }),
  workflowSkill({
    slug: "mysql-ddl-conventions",
    image: "/assets/figma-home/signal-voyager/signal-voyager-anime-v1.webp",
    stack: ["MySQL", "Schema", "Index", "Constraint"],
    en: ["MySQL Schema Design", "Turn a conceptual model into a reviewable physical schema.", "Designs MySQL tables, keys, constraints, indexes, time semantics, states, and character sets for production use.", "Data Design", "Specialist", "Make data contracts explicit before migration code exists."],
    zh: ["MySQL 表结构设计", "将概念数据模型落成可评审的物理 Schema。", "设计生产级表、字段、主外键、约束、索引、时间语义、状态与字符集。", "数据设计", "专项", "在迁移代码出现前先明确数据契约。"],
  }),
  workflowSkill({
    slug: "alembic-migration",
    image: "/assets/figma-home/tidal-memory/tidal-memory-pixel-oil-v2.webp",
    stack: ["Alembic", "SQLAlchemy", "Upgrade", "Rollback"],
    en: ["Alembic Migration", "Ship schema changes with an upgrade and rollback story.", "Builds and verifies revision chains, paired SQL, backfills, compatibility releases, and schema-drift recovery.", "Schema Migration", "Database", "Make database evolution repeatable, reversible, and reviewable."],
    zh: ["Alembic 数据迁移", "让 Schema 变更具备升级、回滚与验证路径。", "构建并校验 Revision 链、配对 SQL、数据回填、兼容发布与漂移恢复。", "结构迁移", "数据库", "让数据库演进可重复、可回退、可审查。"],
  }),
  workflowSkill({
    slug: "config-contract-sync",
    image: "/assets/figma-home/tidal-memory/tidal-memory-pixel-oil-v3.webp",
    stack: ["Environment", "Vite", "FastAPI", "Compose"],
    en: ["Configuration Contract Sync", "Trace one configuration value through every runtime boundary.", "Finds dead values, unread variables, override order, proxy drift, and service-address mismatches across the stack.", "Configuration", "Consistency", "Ensure configuration changes reach the runtime that actually consumes them."],
    zh: ["配置契约一致性", "追踪一个配置值穿过所有运行时边界。", "定位死值、未读取变量、覆盖优先级、代理漂移与服务地址不一致。", "配置治理", "一致性", "确保配置修改真正抵达消费它的运行时。"],
  }),
  workflowSkill({
    slug: "manual-acceptance",
    image: "/assets/projects/linkcv-career-workspace-v1.jpg",
    stack: ["Browser", "E2E", "Visual", "Evidence"],
    en: ["Manual Acceptance", "Verify cross-system behavior where automation stops.", "Creates evidence-driven browser checks for cookies, uploads, downloads, PDFs, visual behavior, and real Web-to-API flows.", "E2E Acceptance", "Human Gate", "Keep unexecuted manual checks from being reported as passed."],
    zh: ["人工端到端验收", "在自动化止步之处验证跨系统真实行为。", "为 Cookie、上传下载、PDF、视觉行为及 Web 到 API 链路生成证据化验收清单。", "端到端验收", "人工门禁", "避免尚未执行的人工检查被误报为通过。"],
  }),
  workflowSkill({
    slug: "feature-completion-audit",
    image: "/assets/projects/linkrag-knowledge-convergence-v1.jpg",
    stack: ["Requirements", "Coverage", "Evidence", "Audit"],
    en: ["Feature Completion Audit", "Decide whether a feature is truly complete against its source.", "Independently checks requirement coverage, acceptance alignment, boundaries, integration, tests, and scope deviation.", "Completion Audit", "Evidence", "Replace 'looks done' with a traceable readiness conclusion."],
    zh: ["功能完成度审计", "对照需求源头，判断功能是否真正完成。", "独立核验需求覆盖、验收对齐、正确性边界、契约集成、测试证据与范围偏离。", "完成度审计", "证据", "用可追溯结论替代“看起来做完了”。"],
  }),
  workflowSkill({
    slug: "incident-triage",
    image: "/assets/projects/linkcli-trusted-gateway-v1.jpg",
    stack: ["Logs", "Network", "Runtime", "Diagnosis"],
    en: ["Incident Triage", "Follow evidence across the full runtime chain before fixing.", "Separates network, configuration, migration, session, data, code, build, deployment, and dependency failures.", "Diagnostics", "Read-only", "Find the actual failing boundary before authorizing a repair."],
    zh: ["故障分诊", "沿完整运行链路追踪证据，再决定如何修复。", "区分网络、配置、迁移、登录态、数据、代码、构建、部署与外部依赖故障。", "故障诊断", "只读", "在授权修复前先找到真正失败的边界。"],
  }),
  workflowSkill({
    slug: "doc-maintenance-sync",
    image: "/assets/figma-home/engineering-raw-2.png",
    stack: ["Docs", "Architecture", "API", "Operations"],
    en: ["Project Knowledge Sync", "Keep long-lived documentation aligned with running code.", "Updates module ownership, architecture, HTTP contracts, configuration, development, and deployment knowledge from repository truth.", "Documentation", "Long-lived", "Preserve project knowledge without allowing documentation to drift from reality."],
    zh: ["长期项目知识同步", "让长期文档始终与运行中的代码保持一致。", "依据仓库事实维护模块职责、架构、HTTP 契约、配置、开发与部署说明。", "知识维护", "长期", "沉淀项目知识，同时避免文档脱离真实实现。"],
  }),
];

export function getSkill(slug?: string) {
  return skillDefinitions.find((skill) => skill.slug === slug);
}
