# InkOS Code Wiki

> 自动化小说写作 AI Agent —— 10-agent 管道，支持写、审、改全流程，带连续性追踪

---

## 1. 项目概览

### 1.1 项目定位

InkOS 是一个基于多 Agent 架构的自动化小说创作系统，能够：
- 自动生成小说章节（草稿 → 审计 → 修订）
- 追踪故事连续性（角色记忆、物资、伏笔）
- 支持多种题材（玄幻、仙侠、都市、科幻等）
- 提供 CLI、TUI、Web Studio 三种交互方式

### 1.2 架构总览

```
┌─────────────────────────────────────────────────────────────────────┐
│                      InkOS 架构层次                               │
├─────────────────────────────────────────────────────────────────────┤
│  交互层                                                            │
│  ├── CLI (packages/cli)                                           │
│  ├── TUI (packages/cli/tui)                                      │
│  └── Studio (packages/studio)                                    │
├─────────────────────────────────────────────────────────────────────┤
│  核心层 (packages/core)                                            │
│  ├── Agents         # 10+ 专业写作 Agent                          │
│  ├── Pipeline       # 任务编排与执行                               │
│  ├── State          # 长期记忆与状态管理                            │
│  ├── LLM            # 大语言模型抽象层                             │
│  └── Models         # 数据模型与 Schema                            │
├─────────────────────────────────────────────────────────────────────┤
│  持久层                                                            │
│  ├── 文件存储 (books/{bookId}/)                                   │
│  └── SQLite (memory.db)                                           │
└─────────────────────────────────────────────────────────────────────┘
```

### 1.3 技术栈

| 层次 | 技术 | 版本 |
|------|------|------|
| 语言 | TypeScript | ^5.8.0 |
| 框架 | React (Studio/TUI) | ^19.2.4 |
| LLM SDK | @mariozechner/pi-ai | ^0.67.1 |
| 数据库 | SQLite (Node 22+) | - |
| 验证 | Zod | ^3.25.76 |
| 构建 | Vite | ^6.5.0 |

---

## 2. 核心模块详解

### 2.1 Agents 系统

#### 2.1.1 Agent 架构

所有 Agent 继承自 `BaseAgent`，共享统一的 LLM 调用接口：

```typescript
// packages/core/src/agents/base.ts
export interface AgentContext {
  readonly client: LLMClient;      // LLM 客户端
  readonly model: string;          // 模型名称
  readonly projectRoot: string;    // 项目根目录
  readonly bookId?: string;        // 当前书籍 ID
  readonly logger?: Logger;        // 日志器
  readonly onStreamProgress?: OnStreamProgress; // 流式进度回调
}
```

#### 2.1.2 核心 Agent 列表

| Agent | 职责 | 文件路径 |
|-------|------|----------|
| **Architect** | 生成基础设定（世界观、角色、伏笔） | [agents/architect.ts](file:///Users/wacai/Downloads/inkos/packages/core/src/agents/architect.ts) |
| **Writer** | 创作章节正文 | [agents/writer.ts](file:///Users/wacai/Downloads/inkos/packages/core/src/agents/writer.ts) |
| **Planner** | 规划单章意图 | [agents/planner.ts](file:///Users/wacai/Downloads/inkos/packages/core/src/agents/planner.ts) |
| **Composer** | 组装运行时上下文 | [agents/composer.ts](file:///Users/wacai/Downloads/inkos/packages/core/src/agents/composer.ts) |
| **ContinuityAuditor** | 33维度连续性审计 | [agents/continuity.ts](file:///Users/wacai/Downloads/inkos/packages/core/src/agents/continuity.ts) |
| **Reviser** | 修复审计问题 | [agents/reviser.ts](file:///Users/wacai/Downloads/inkos/packages/core/src/agents/reviser.ts) |
| **LengthNormalizer** | 字数归一化 | [agents/length-normalizer.ts](file:///Users/wacai/Downloads/inkos/packages/core/src/agents/length-normalizer.ts) |
| **Radar** | 市场趋势扫描 | [agents/radar.ts](file:///Users/wacai/Downloads/inkos/packages/core/src/agents/radar.ts) |
| **FoundationReviewer** | 基础设定审核 | [agents/foundation-reviewer.ts](file:///Users/wacai/Downloads/inkos/packages/core/src/agents/foundation-reviewer.ts) |
| **StateValidator** | 状态验证 | [agents/state-validator.ts](file:///Users/wacai/Downloads/inkos/packages/core/src/agents/state-validator.ts) |

#### 2.1.3 Writer Agent 核心流程

`WriterAgent` 是最核心的创作 Agent，执行两阶段流程：

**Phase 1: 创作阶段** (temperature=0.7)
- 加载所有真相文件（世界状态、资源账本、伏笔池等）
- 构建上下文（智能过滤 + POV 感知）
- 生成章节正文

**Phase 2: 状态结算** (temperature=0.3)
- Observer: 从正文中提取 9 类事实（角色、位置、资源、关系、情感等）
- Reflector: 将观察结果合并回真相文件

```typescript
// WriterAgent.writeChapter 核心流程
async writeChapter(input: WriteChapterInput): Promise<WriteChapterOutput> {
  // 1. 加载真相文件
  const [storyBible, currentState, ledger, hooks, ...] = await Promise.all([...]);
  
  // 2. 构建创作提示
  const creativeSystemPrompt = buildWriterSystemPrompt(...);
  const creativeUserPrompt = this.buildGovernedUserPrompt(...);
  
  // 3. 调用 LLM 生成正文
  const creativeResponse = await this.chat([
    { role: "system", content: creativeSystemPrompt },
    { role: "user", content: creativeUserPrompt },
  ], { temperature: 0.7 });
  
  // 4. 状态结算（Observer + Reflector）
  const settleResult = await this.settle({ ... });
  
  // 5. 后写校验（AI味检测、重复检测等）
  const ruleViolations = validatePostWrite(content, ...);
  
  return { chapterNumber, title, content, ... };
}
```

#### 2.1.4 Architect Agent 输出结构

Phase 5 架构师输出 5 个核心区块：

| 区块 | 内容 | 字数限制 |
|------|------|----------|
| `story_frame` | 主题、冲突、世界观底色、终局方向 | ≤3000 字 |
| `volume_map` | 分卷地图 + 节奏原则 | ≤5000 字 |
| `roles` | 角色卡片（一人一卡） | ≤8000 字 |
| `book_rules` | YAML 配置（主角锁定、禁忌等） | ≤500 字 |
| `pending_hooks` | 初始伏笔池（13列表格） | ≤2000 字 |

---

### 2.2 Pipeline 系统

#### 2.2.1 PipelineRunner 核心职责

`PipelineRunner` 是任务编排核心，负责：
- 管理 Agent 生命周期
- 协调多 Agent 协作
- 处理状态快照与恢复
- 触发 Webhook 通知

```typescript
// packages/core/src/pipeline/runner.ts
export interface PipelineConfig {
  readonly client: LLMClient;           // LLM 客户端
  readonly model: string;               // 默认模型
  readonly projectRoot: string;         // 项目根目录
  readonly notifyChannels?: NotifyChannel[];  // 通知通道
  readonly modelOverrides?: Record<string, AgentLLMOverride>;  // Agent 级模型路由
  readonly logger?: Logger;             // 日志器
}
```

#### 2.2.2 完整写作管线

```
用户请求 ──► Plan ──► Compose ──► Draft ──► Audit ──► Revise ──► Ready
               │         │          │          │          │
               ▼         ▼          ▼          ▼          ▼
          Planner    Composer    Writer    Auditor    Reviser
               │         │          │          │          │
               └─────────┴──────────┴──────────┴──────────┘
                            │
                            ▼
                      StateManager
                      (状态持久化)
```

**原子操作方法**：

| 方法 | 功能 | 返回类型 |
|------|------|----------|
| `runRadar()` | 扫描市场趋势 | `RadarResult` |
| `initBook()` | 创建新书 | `void` |
| `writeDraft()` | 写单章草稿 | `DraftResult` |
| `planChapter()` | 规划章节意图 | `PlanChapterResult` |
| `composeChapter()` | 组装上下文 | `ComposeChapterResult` |
| `auditDraft()` | 审计章节 | `AuditResult` |
| `reviseDraft()` | 修订章节 | `ReviseResult` |

---

### 2.3 状态管理系统

#### 2.3.1 真相文件体系

每本书维护 7 个真相文件作为唯一事实来源：

| 文件 | 用途 | 更新频率 |
|------|------|----------|
| `current_state.md` | 世界状态（角色位置、关系、已知信息） | 每章 |
| `particle_ledger.md` | 资源账本（物品、金钱、物资） | 每章 |
| `pending_hooks.md` | 未闭合伏笔 | 每章 |
| `chapter_summaries.md` | 各章摘要 | 每章 |
| `subplot_board.md` | 支线进度板 | 按需 |
| `emotional_arcs.md` | 情感弧线 | 按需 |
| `character_matrix.md` | 角色交互矩阵 | 按需 |

#### 2.3.2 StateManager 核心方法

```typescript
// packages/core/src/state/manager.ts
class StateManager {
  // 锁定机制
  acquireBookLock(bookId: string): Promise<() => Promise<void>>
  
  // 书籍管理
  loadBookConfig(bookId: string): Promise<BookConfig>
  saveBookConfig(bookId: string, config: BookConfig): Promise<void>
  listBooks(): Promise<ReadonlyArray<string>>
  
  // 章节管理
  getNextChapterNumber(bookId: string): Promise<number>
  loadChapterIndex(bookId: string): Promise<ReadonlyArray<ChapterMeta>>
  saveChapterIndex(bookId: string, index: ChapterMeta[]): Promise<void>
  
  // 状态快照
  snapshotState(bookId: string, chapterNumber: number): Promise<void>
  restoreState(bookId: string, chapterNumber: number): Promise<boolean>
  rollbackToChapter(bookId: string, targetChapter: number): Promise<number[]>
}
```

#### 2.3.3 运行时状态架构 (Phase 5+)

从 v13 开始，真相文件的权威来源从 Markdown 迁移到结构化 JSON：

```
story/
├── outline/           # 架构师输出
│   ├── story_frame.md   # 主题、冲突、世界观
│   └── volume_map.md    # 分卷地图
├── roles/             # 角色卡片
│   ├── 主要角色/
│   └── 次要角色/
├── state/             # 结构化状态（Zod 校验）
│   ├── manifest.json
│   ├── hooks.json
│   ├── summaries.json
│   └── current_state.json
├── runtime/           # 每章运行时产物
│   ├── chapter-0001.intent.md
│   ├── chapter-0001.context.json
│   └── chapter-0001.rule-stack.yaml
└── memory.db          # SQLite 时序记忆（Node 22+）
```

---

### 2.4 LLM 抽象层

#### 2.4.1 LLMClient 接口

```typescript
// packages/core/src/llm/provider.ts
export interface LLMClient {
  readonly provider: "openai" | "anthropic";
  readonly service?: string;              // 服务名称（moonshot, google 等）
  readonly apiFormat: "chat" | "responses";
  readonly stream: boolean;
  readonly defaults: {
    temperature: number;
    maxTokens: number;
    thinkingBudget: number;
    extra: Record<string, unknown>;
  };
}
```

#### 2.4.2 支持的 LLM 提供商

| 提供商 | 支持模型 | 文件路径 |
|--------|----------|----------|
| OpenAI | gpt-4o, gpt-4-turbo | [endpoints/openai.ts](file:///Users/wacai/Downloads/inkos/packages/core/src/llm/providers/endpoints/openai.ts) |
| Anthropic | claude-3-5-sonnet | [endpoints/anthropic.ts](file:///Users/wacai/Downloads/inkos/packages/core/src/llm/providers/endpoints/anthropic.ts) |
| Google | gemini-2.5-flash | [endpoints/google.ts](file:///Users/wacai/Downloads/inkos/packages/core/src/llm/providers/endpoints/google.ts) |
| Moonshot | kimi-k2.5, kimi-k2.6 | [endpoints/moonshot.ts](file:///Users/wacai/Downloads/inkos/packages/core/src/llm/providers/endpoints/moonshot.ts) |
| MiniMax | MiniMax-M2.7 | [endpoints/minimax.ts](file:///Users/wacai/Downloads/inkos/packages/core/src/llm/providers/endpoints/minimax.ts) |
| 智谱 | glm-4, glm-4-plus | [endpoints/zhipu.ts](file:///Users/wacai/Downloads/inkos/packages/core/src/llm/providers/endpoints/zhipu.ts) |
| 百炼 | qwen-2-max | [endpoints/bailian.ts](file:///Users/wacai/Downloads/inkos/packages/core/src/llm/providers/endpoints/bailian.ts) |
| Ollama | 本地模型 | [endpoints/ollama.ts](file:///Users/wacai/Downloads/inkos/packages/core/src/llm/providers/endpoints/ollama.ts) |

#### 2.4.3 多模型路由

不同 Agent 可配置不同模型：

```typescript
// 配置示例
const modelOverrides = {
  writer: "claude-3-5-sonnet",           // 创意写作用 Claude
  auditor: "gpt-4o-mini",                 // 审计用便宜快速的模型
  radar: "local-model",                   // 雷达用本地模型
  architect: {                            // 完整配置
    model: "kimi-k2.5",
    provider: "openai",
    baseUrl: "https://api.moonshot.cn/v1",
    apiKeyEnv: "MOONSHOT_API_KEY",
  },
};
```

---

## 3. 数据模型

### 3.1 核心数据结构

#### 3.1.1 BookConfig

```typescript
// packages/core/src/models/book.ts
export interface BookConfig {
  readonly id: string;
  readonly title: string;
  readonly genre: string;
  readonly platform: string;
  readonly status: BookStatus;
  readonly chapterWordCount: number;
  readonly targetChapters: number;
  readonly language?: "zh" | "en";
  readonly createdAt: string;
  readonly updatedAt: string;
}
```

#### 3.1.2 ChapterMeta

```typescript
// packages/core/src/models/chapter.ts
export interface ChapterMeta {
  readonly number: number;
  readonly title: string;
  readonly status: "drafted" | "ready-for-review" | "audit-failed";
  readonly wordCount: number;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly auditIssues: ReadonlyArray<string>;
  readonly lengthWarnings?: ReadonlyArray<string>;
  readonly tokenUsage?: TokenUsageSummary;
}
```

#### 3.1.3 RuntimeStateDelta

```typescript
// packages/core/src/models/runtime-state.ts
export interface RuntimeStateDelta {
  readonly chapter: number;
  readonly hookOps?: HookOps;           // 伏笔操作（upsert/mention/resolve/defer）
  readonly chapterSummary?: ChapterSummaryRow;
  readonly currentStatePatch?: CurrentStatePatch;
}
```

#### 3.1.4 InputGovernance（输入治理）

```typescript
// packages/core/src/models/input-governance.ts
export interface ChapterMemo {
  readonly goal: string;                // 本章目标
  readonly mustKeep: string;            // 必须保留
  readonly mustAvoid: string;           // 必须避免
  readonly conflictResolution: string;   // 冲突处理
}

export interface RuleStack {
  readonly sections: RuleStackSections;  // 硬护栏、软约束、诊断规则
  readonly activeOverrides: ActiveOverride[];
}
```

### 3.2 项目配置

```typescript
// packages/core/src/models/project.ts
export interface ProjectConfig {
  readonly name: string;
  readonly version: "0.1.0";
  readonly language: "zh" | "en";
  readonly llm: LLMConfig;
  readonly notify: NotifyChannel[];
  readonly modelOverrides?: Record<string, string | AgentLLMOverride>;
  readonly inputGovernanceMode: "legacy" | "v2";
  readonly daemon: {
    schedule: { radarCron: string; writeCron: string };
    maxConcurrentBooks: number;
    chaptersPerCycle: number;
    qualityGates: QualityGates;
  };
}
```

---

## 4. CLI 模块

### 4.1 命令结构

```typescript
// packages/cli/src/program.ts
export function createProgram(hooks: ProgramHooks = {}): Command {
  const program = new Command();
  
  program
    .name("inkos")
    .description("InkOS — Multi-agent novel production system")
    .version(version)
    .option("--service <service>", "Override LLM service")
    .option("--model <model>", "Override LLM model")
    .option("--api-key-env <envVar>", "API key from env")
    .option("--base-url <url>", "Override base URL")
    .action(async () => {
      await launchStudioEntry(process.cwd(), "4567");
    });
  
  // 注册子命令
  program.addCommand(initCommand);
  program.addCommand(bookCommand);
  program.addCommand(writeCommand);
  program.addCommand(planCommand);
  // ... 更多命令
}
```

### 4.2 核心命令列表

| 命令 | 说明 | 文件路径 |
|------|------|----------|
| `inkos init` | 初始化项目 | [commands/init.ts](file:///Users/wacai/Downloads/inkos/packages/cli/src/commands/init.ts) |
| `inkos book` | 书籍管理 | [commands/book.ts](file:///Users/wacai/Downloads/inkos/packages/cli/src/commands/book.ts) |
| `inkos write` | 写作管线 | [commands/write.ts](file:///Users/wacai/Downloads/inkos/packages/cli/src/commands/write.ts) |
| `inkos plan` | 规划章节 | [commands/plan.ts](file:///Users/wacai/Downloads/inkos/packages/cli/src/commands/plan.ts) |
| `inkos compose` | 组装上下文 | [commands/compose.ts](file:///Users/wacai/Downloads/inkos/packages/cli/src/commands/compose.ts) |
| `inkos draft` | 写草稿 | [commands/draft.ts](file:///Users/wacai/Downloads/inkos/packages/cli/src/commands/draft.ts) |
| `inkos audit` | 审计章节 | [commands/audit.ts](file:///Users/wacai/Downloads/inkos/packages/cli/src/commands/audit.ts) |
| `inkos revise` | 修订章节 | [commands/revise.ts](file:///Users/wacai/Downloads/inkos/packages/cli/src/commands/revise.ts) |
| `inkos agent` | 自然语言 Agent | [commands/agent.ts](file:///Users/wacai/Downloads/inkos/packages/cli/src/commands/agent.ts) |
| `inkos studio` | 启动 Web 工作台 | [commands/studio.ts](file:///Users/wacai/Downloads/inkos/packages/cli/src/commands/studio.ts) |
| `inkos tui` | 启动 TUI | [commands/tui.ts](file:///Users/wacai/Downloads/inkos/packages/cli/src/commands/tui.ts) |

---

## 5. 交互运行时

### 5.1 自然语言路由

`nl-router.ts` 实现自然语言意图解析：

```typescript
// packages/core/src/interaction/nl-router.ts
export function routeNaturalLanguageIntent(
  input: string,
  context: NaturalLanguageRoutingContext,
): InteractionIntentType | null {
  // 意图匹配示例
  if (input.includes("写下一章")) return "write_next";
  if (input.includes("审计")) return "audit_chapter";
  if (input.includes("修订")) return "revise_chapter";
  if (input.includes("创建书")) return "create_book";
  if (input.includes("改名")) return "rename_character";
  // ... 更多意图
}
```

### 5.2 Agent 工具集

支持 18 个工具供 LLM 调用：

| 工具 | 功能 |
|------|------|
| `write_draft` | 写章节草稿 |
| `plan_chapter` | 规划章节意图 |
| `compose_chapter` | 组装上下文 |
| `audit_chapter` | 审计章节 |
| `revise_chapter` | 修订章节 |
| `scan_market` | 扫描市场趋势 |
| `create_book` | 创建新书 |
| `update_author_intent` | 更新作者意图 |
| `update_current_focus` | 更新当前焦点 |
| `get_book_status` | 获取书籍状态 |
| `read_truth_files` | 读取真相文件 |
| `list_books` | 列出书籍 |
| `write_full_pipeline` | 完整管线写作 |
| `web_fetch` | 网页抓取 |
| `import_style` | 导入文风 |
| `import_canon` | 导入正典 |
| `import_chapters` | 导入章节 |
| `write_truth_file` | 写入真相文件 |

---

## 6. 持久化与存储

### 6.1 文件结构

```
project-root/
├── inkos.json              # 项目配置
├── .inkos/
│   └── secrets.json        # API Key 存储
└── books/
    └── {bookId}/
        ├── book.json           # 书籍配置
        ├── chapters/
        │   ├── index.json      # 章节索引
        │   ├── 0001_标题.md    # 章节内容
        │   └── ...
        └── story/
            ├── outline/        # Phase 5 架构输出
            ├── roles/          # 角色卡片
            ├── state/          # 结构化状态 JSON
            ├── runtime/        # 运行时产物
            ├── snapshots/      # 状态快照
            ├── current_state.md
            ├── particle_ledger.md
            ├── pending_hooks.md
            ├── chapter_summaries.md
            ├── subplot_board.md
            ├── emotional_arcs.md
            ├── character_matrix.md
            ├── book_rules.md
            ├── story_bible.md  # 兼容指针
            └── memory.db       # SQLite 记忆库
```

### 6.2 SQLite 时序记忆

Node 22+ 环境下自动启用 SQLite 记忆数据库：

```typescript
// packages/core/src/state/memory-db.ts
export interface Fact {
  readonly id: string;
  readonly chapter: number;
  readonly type: "character" | "location" | "resource" | "relationship" | ...;
  readonly content: string;
  readonly embedding?: number[];
  readonly createdAt: string;
}

export interface StoredSummary {
  readonly chapter: number;
  readonly title: string;
  readonly summary: string;
  readonly characters: string[];
  readonly events: string[];
}
```

---

## 7. 运行与部署

### 7.1 安装与运行

```bash
# 安装
npm install -g @actalk/inkos

# 初始化项目
inkos init my-novel
cd my-novel

# 配置 LLM
inkos config set-global \
  --provider custom \
  --base-url https://api.moonshot.cn/v1 \
  --api-key-env MOONSHOT_API_KEY \
  --model kimi-k2.5

# 启动 Studio
inkos studio

# 或启动 TUI
inkos tui

# 写一章
inkos write next 我的小说
```

### 7.2 开发环境

```bash
# 克隆项目
git clone https://github.com/Narcooo/inkos.git
cd inkos

# 安装依赖
pnpm install

# 构建所有包
pnpm build

# 运行测试
pnpm test

# 类型检查
pnpm typecheck
```

### 7.3 守护进程模式

```bash
# 启动后台守护进程
inkos up -q

# 停止守护进程
inkos down
```

守护进程配置：

| 参数 | 默认值 | 说明 |
|------|--------|------|
| `radarCron` | `0 */6 * * *` | 雷达扫描间隔 |
| `writeCron` | `*/15 * * * *` | 写作周期 |
| `maxConcurrentBooks` | 3 | 最大并发书籍数 |
| `chaptersPerCycle` | 1 | 每周期章节数 |
| `maxChaptersPerDay` | 50 | 每日上限 |

---

## 8. 扩展与集成

### 8.1 添加新 Agent

1. 创建新 Agent 类继承 `BaseAgent`
2. 实现 `name` 属性和核心方法
3. 在 `pipeline/runner.ts` 中注册 Agent
4. 添加到 `project.ts` 的模型路由配置

### 8.2 添加新 LLM 提供商

1. 在 `llm/providers/endpoints/` 创建新文件
2. 实现 `InkosEndpoint` 和 `InkosModel`
3. 在 `llm/providers/index.ts` 中导出
4. 在 `llm/service-presets.ts` 中添加预设

### 8.3 Webhook 集成

```typescript
// 配置示例
const notifyChannels: NotifyChannel[] = [
  {
    type: "webhook",
    url: "https://your-server/webhook",
    secret: "hmac-secret",
    events: ["chapter-complete", "audit-failed", "revision-complete"],
  },
  {
    type: "telegram",
    botToken: "xxx",
    chatId: "xxx",
  },
];
```

---

## 9. 质量保障

### 9.1 审计维度（33项）

| 类别 | 维度示例 |
|------|----------|
| 角色记忆 | 角色是否记得未经历的事 |
| 物资连续性 | 资源是否凭空出现/消失 |
| 伏笔回收 | 伏笔是否按时回收 |
| 大纲偏离 | 是否偏离卷纲 |
| 叙事节奏 | 节奏单调检测 |
| 情感弧线 | 情感变化是否合理 |
| AI味检测 | 高频词、句式单调 |

### 9.2 后写校验

```typescript
// packages/core/src/agents/post-write-validator.ts
export function validatePostWrite(
  content: string,
  genreProfile: GenreProfile,
  bookRules: BookRules | null,
  language: LengthLanguage,
): PostWriteViolation[]
```

校验规则：
- 跨章重复检测
- 段落长度漂移
- 标题重复检测
- 敏感词检测
- AI痕迹检测

---

## 10. 故障排除

### 10.1 常见错误

| 错误 | 原因 | 解决方案 |
|------|------|----------|
| API 返回 400 | temperature/model 约束 | 检查模型要求 |
| API 返回 401 | API Key 无效 | 检查环境变量 |
| API 返回 403 | 内容审查拦截 | 更换提供商 |
| API 返回 429 | 请求过多 | 等待或调整配额 |
| 连接失败 | baseUrl 错误 | 检查 URL 配置 |

### 10.2 诊断命令

```bash
# 诊断配置问题
inkos doctor

# 查看状态
inkos status

# 查看日志
cat inkos.log
```

---

## 附录：文件清单

### 核心包结构

```
packages/core/src/
├── agents/           # 10+ Agent 实现
├── interaction/      # 交互运行时
├── llm/              # LLM 抽象层
│   └── providers/
│       └── endpoints/ # 各提供商实现
├── models/           # 数据模型
├── notify/           # 通知推送
├── pipeline/         # 管道编排
├── state/            # 状态管理
└── utils/            # 工具函数
```

### CLI 包结构

```
packages/cli/src/
├── commands/         # CLI 命令
├── tui/              # 终端界面
├── index.ts          # 入口
└── program.ts        # 命令注册
```

### Studio 包结构

```
packages/studio/src/
├── api/              # API 服务
├── components/       # React 组件
├── hooks/            # 自定义 Hooks
├── pages/            # 页面
├── store/            # 状态管理
├── App.tsx           # 主应用
└── main.tsx          # 入口
```

---

**版本**: v1.3.6  
**许可证**: AGPL-3.0-only  
**仓库**: [https://github.com/Narcooo/inkos](https://github.com/Narcooo/inkos)