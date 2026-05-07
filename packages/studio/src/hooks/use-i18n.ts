import { useApi } from "./use-api";

type Lang = "zh" | "en" | "ko";

const strings = {
  // Header
  "nav.books": { zh: "书籍", en: "Books", ko: "책" },
  "nav.newBook": { zh: "新建书籍", en: "New Book", ko: "새 책" },
  "nav.config": { zh: "模型配置", en: "Model Config", ko: "모델 설정" },
  "nav.connected": { zh: "已连接", en: "Connected", ko: "연결됨" },
  "nav.disconnected": { zh: "未连接", en: "Disconnected", ko: "연결 안 됨" },

  // Dashboard
  "dash.title": { zh: "书籍列表", en: "Books", ko: "책 목록" },
  "dash.noBooks": { zh: "还没有书", en: "No books yet", ko: "아직 책이 없습니다" },
  "dash.createFirst": { zh: "创建第一本书开始写作", en: "Create your first book to get started", ko: "첫 번째 책을 만들어 작성 시작" },
  "dash.writeNext": { zh: "写下一章", en: "Write Next", ko: "다음 장 쓰기" },
  "dash.writing": { zh: "写作中...", en: "Writing...", ko: "작성 중..." },
  "dash.stats": { zh: "统计", en: "Stats", ko: "통계" },
  "dash.chapters": { zh: "章", en: "chapters", ko: "장" },
  "dash.recentEvents": { zh: "最近事件", en: "Recent Events", ko: "최근 이벤트" },
  "dash.writingProgress": { zh: "写作进度", en: "Writing Progress", ko: "작성 진행 상황" },

  // Book Detail
  "book.writeNext": { zh: "写下一章", en: "Write Next", ko: "다음 장 쓰기" },
  "book.draftOnly": { zh: "仅草稿", en: "Draft Only", ko: "초안만" },
  "book.approveAll": { zh: "全部通过", en: "Approve All", ko: "모두 승인" },
  "book.analytics": { zh: "数据分析", en: "Analytics", ko: "분석" },
  "book.noChapters": { zh: "暂无章节，点击「写下一章」开始", en: 'No chapters yet. Click "Write Next" to start.', ko: "아직 장이 없습니다. '다음 장 쓰기'를 클릭하여 시작하세요." },
  "book.approve": { zh: "通过", en: "Approve", ko: "승인" },
  "book.reject": { zh: "驳回", en: "Reject", ko: "거절" },
  "book.words": { zh: "字", en: "words", ko: "단어" },

  // Chapter Reader
  "reader.backToList": { zh: "返回列表", en: "Back to List", ko: "목록으로 돌아가기" },
  "reader.approve": { zh: "通过", en: "Approve", ko: "승인" },
  "reader.reject": { zh: "驳回", en: "Reject", ko: "거절" },
  "reader.chapterList": { zh: "章节列表", en: "Chapter List", ko: "장 목록" },
  "reader.characters": { zh: "字符", en: "characters", ko: "문자" },
  "reader.edit": { zh: "编辑", en: "Edit", ko: "편집" },
  "reader.preview": { zh: "预览", en: "Preview", ko: "미리보기" },

  // Book Create
  "create.title": { zh: "创建书籍", en: "Create Book", ko: "책 만들기" },
  "create.bookTitle": { zh: "书名", en: "Title", ko: "제목" },
  "create.language": { zh: "语言", en: "Language", ko: "언어" },
  "create.genre": { zh: "题材", en: "Genre", ko: "장르" },
  "create.wordsPerChapter": { zh: "每章字数", en: "Words / Chapter", ko: "장당 단어 수" },
  "create.targetChapters": { zh: "目标章数", en: "Target Chapters", ko: "목표 장 수" },
  "create.creating": { zh: "创建中...", en: "Creating...", ko: "만들 중..." },
  "create.submit": { zh: "创建书籍", en: "Create Book", ko: "책 만들기" },
  "create.titleRequired": { zh: "请输入书名", en: "Title is required", ko: "제목을 입력하세요" },
  "create.genreRequired": { zh: "请选择题材", en: "Genre is required", ko: "장르를 선택하세요" },
  "create.placeholder": { zh: "请输入书名...", en: "Book title...", ko: "책 제목..." },

  // Analytics
  "analytics.title": { zh: "数据分析", en: "Analytics", ko: "분석" },
  "analytics.totalChapters": { zh: "总章数", en: "Total Chapters", ko: "총 장 수" },
  "analytics.totalWords": { zh: "总字数", en: "Total Words", ko: "총 단어 수" },
  "analytics.avgWords": { zh: "平均字数/章", en: "Avg Words/Chapter", ko: "평균 단어/장" },
  "analytics.statusDist": { zh: "状态分布", en: "Status Distribution", ko: "상태 분포" },

  // Breadcrumb
  "bread.books": { zh: "书籍", en: "Books", ko: "책" },
  "bread.newBook": { zh: "新建书籍", en: "New Book", ko: "새 책" },
  "bread.config": { zh: "配置", en: "Config", ko: "설정" },
  "bread.home": { zh: "首页", en: "Home", ko: "홈" },
  "bread.chapter": { zh: "第{n}章", en: "Chapter {n}", ko: "{n}장" },

  // Config
  "config.title": { zh: "项目配置", en: "Project Config", ko: "프로젝트 설정" },
  "config.project": { zh: "项目名", en: "Project", ko: "프로젝트" },
  "config.language": { zh: "语言", en: "Language", ko: "언어" },
  "config.provider": { zh: "提供方", en: "Provider", ko: "제공자" },
  "config.model": { zh: "模型", en: "Model", ko: "모델" },
  "config.editHint": { zh: "通过 CLI 编辑配置：", en: "Edit via CLI:", ko: "CLI로 편집:" },

  // Sidebar
  "nav.system": { zh: "系统", en: "System", ko: "시스템" },
  "nav.daemon": { zh: "守护进程", en: "Daemon", ko: "데몬" },
  "nav.logs": { zh: "日志", en: "Logs", ko: "로그" },
  "nav.running": { zh: "运行中", en: "Running", ko: "실행 중" },
  "nav.agentOnline": { zh: "代理在线", en: "Agent Online", ko: "에이전트 온라인" },
  "nav.agentOffline": { zh: "代理离线", en: "Agent Offline", ko: "에이전트 오프라인" },
  "nav.tools": { zh: "工具", en: "Tools", ko: "도구" },
  "nav.style": { zh: "文风", en: "Style", ko: "스타일" },
  "nav.import": { zh: "导入", en: "Import", ko: "가져오기" },
  "nav.radar": { zh: "市场雷达", en: "Radar", ko: "레이더" },
  "nav.doctor": { zh: "环境诊断", en: "Doctor", ko: "진단" },

  // Book Detail extras
  "book.deleteBook": { zh: "删除书籍", en: "Delete Book", ko: "책 삭제" },
  "book.confirmDelete": { zh: "确认删除此书及所有章节？", en: "Delete this book and all chapters?", ko: "이 책과 모든 장을 삭제하시겠습니까?" },
  "book.settings": { zh: "书籍设置", en: "Book Settings", ko: "책 설정" },
  "book.status": { zh: "状态", en: "Status", ko: "상태" },
  "book.drafting": { zh: "草稿中...", en: "Drafting...", ko: "초안 작성 중..." },
  "book.pipelineWriting": { zh: "后台正在写作，本页会在完成后自动刷新。", en: "Background writing is running. This page will refresh automatically when it finishes.", ko: "백그라운드에서 작성 중입니다. 완료되면 자동으로 새로고침됩니다." },
  "book.pipelineDrafting": { zh: "后台正在生成草稿，本页会在完成后自动刷新。", en: "Background drafting is running. This page will refresh automatically when it finishes.", ko: "백그라운드에서 초안 생성 중입니다. 완료되면 자동으로 새로고침됩니다." },
  "book.pipelineFailed": { zh: "后台任务失败", en: "Background job failed", ko: "백그라운드 작업 실패" },
  "book.save": { zh: "保存", en: "Save", ko: "저장" },
  "book.saving": { zh: "保存中...", en: "Saving...", ko: "저장 중..." },
  "book.rewrite": { zh: "重写", en: "Rewrite", ko: "다시 쓰기" },
  "book.audit": { zh: "审计", en: "Audit", ko: "감사" },
  "book.export": { zh: "导出", en: "Export", ko: "내보내기" },
  "book.approvedOnly": { zh: "仅已通过", en: "Approved Only", ko: "승인된 것만" },
  "book.manuscriptTitle": { zh: "章节标题", en: "Manuscript Title", ko: "원고 제목" },
  "book.curate": { zh: "操作", en: "Actions", ko: "작업" },
  "book.spotFix": { zh: "精修", en: "Spot Fix", ko: "점수정" },
  "book.polish": { zh: "打磨", en: "Polish", ko: "연마" },
  "book.rework": { zh: "重作", en: "Rework", ko: "재작업" },
  "book.antiDetect": { zh: "反检测", en: "Anti-Detect", ko: "안티 디텍트" },
  "book.statusActive": { zh: "进行中", en: "Active", ko: "진행 중" },
  "book.statusPaused": { zh: "已暂停", en: "Paused", ko: "일시 중지" },
  "book.statusOutlining": { zh: "大纲中", en: "Outlining", ko: "개요 작성 중" },
  "book.statusCompleted": { zh: "已完成", en: "Completed", ko: "완료" },
  "book.statusDropped": { zh: "已放弃", en: "Dropped", ko: "포기" },
  "book.truthFiles": { zh: "真相文件", en: "Truth Files", ko: "진실 파일" },

  // Style
  "style.title": { zh: "文风分析", en: "Style Analyzer", ko: "스타일 분석기" },
  "style.sourceName": { zh: "来源名称", en: "Source Name", ko: "출처 이름" },
  "style.sourceExample": { zh: "如：参考小说", en: "e.g. Reference Novel", ko: "예: 참조 소설" },
  "style.textSample": { zh: "文本样本", en: "Text Sample", ko: "텍스트 샘플" },
  "style.pasteHint": { zh: "粘贴参考文本进行文风分析...", en: "Paste reference text for style analysis...", ko: "스타일 분석을 위해 참조 텍스트를 붙여넣으세요..." },
  "style.analyze": { zh: "分析", en: "Analyze", ko: "분석" },
  "style.analyzing": { zh: "分析中...", en: "Analyzing...", ko: "분석 중..." },
  "style.results": { zh: "分析结果", en: "Analysis Results", ko: "분석 결과" },
  "style.avgSentence": { zh: "平均句长", en: "Avg Sentence Length", ko: "평균 문장 길이" },
  "style.vocabDiversity": { zh: "词汇多样性", en: "Vocabulary Diversity", ko: "어휘 다양성" },
  "style.avgParagraph": { zh: "平均段落长度", en: "Avg Paragraph Length", ko: "평균 단락 길이" },
  "style.sentenceStdDev": { zh: "句长标准差", en: "Sentence StdDev", ko: "문장 표준 편차" },
  "style.topPatterns": { zh: "主要模式", en: "Top Patterns", ko: "주요 패턴" },
  "style.rhetoricalFeatures": { zh: "修辞特征", en: "Rhetorical Features", ko: "수사학적 특징" },
  "style.importToBook": { zh: "导入到书籍", en: "Import to Book", ko: "책에 가져오기" },
  "style.selectBook": { zh: "选择书籍...", en: "Select book...", ko: "책 선택..." },
  "style.importGuide": { zh: "导入文风指南", en: "Import Style Guide", ko: "스타일 가이드 가져오기" },
  "style.emptyHint": { zh: "粘贴文本并点击分析查看文风档案", en: "Paste text and click Analyze to see style profile", ko: "텍스트를 붙여넣고 분석을 클릭하여 스타일 프로필을 확인하세요" },

  // Import
  "import.title": { zh: "导入工具", en: "Import Tools", ko: "가져오기 도구" },
  "import.chapters": { zh: "导入章节", en: "Import Chapters", ko: "장 가져오기" },
  "import.canon": { zh: "导入母本", en: "Import Canon", ko: "캐논 가져오기" },
  "import.fanfic": { zh: "同人创作", en: "Fanfic", ko: "팬픽" },
  "import.selectTarget": { zh: "选择目标书籍...", en: "Select target book...", ko: "대상 책 선택..." },
  "import.splitRegex": { zh: "分割正则（可选）", en: "Split regex (optional)", ko: "분할 정규식 (선택 사항)" },
  "import.pasteChapters": { zh: "粘贴章节文本...", en: "Paste chapter text...", ko: "장 텍스트 붙여넣기..." },
  "import.selectSource": { zh: "选择源（母本）...", en: "Select source (parent)...", ko: "출처 선택 (모체)..." },
  "import.selectDerivative": { zh: "选择目标（衍生）...", en: "Select target (derivative)...", ko: "대상 선택 (파생)..." },
  "import.fanficTitle": { zh: "同人小说标题", en: "Fanfic title", ko: "팬픽 제목" },
  "import.pasteMaterial": { zh: "粘贴原作文本/设定/角色资料...", en: "Paste source material...", ko: "출처 자료 붙여넣기..." },
  "import.importing": { zh: "导入中...", en: "Importing...", ko: "가져오는 중..." },
  "import.creating": { zh: "创建中...", en: "Creating...", ko: "만들 중..." },

  // Radar
  "radar.title": { zh: "市场雷达", en: "Market Radar", ko: "시장 레이더" },
  "radar.scan": { zh: "扫描市场", en: "Scan Market", ko: "시장 스캔" },
  "radar.scanning": { zh: "扫描中...", en: "Scanning...", ko: "스캔 중..." },
  "radar.summary": { zh: "市场概要", en: "Market Summary", ko: "시장 요약" },
  "radar.emptyHint": { zh: "点击「扫描市场」分析当前趋势和机会", en: "Click \"Scan Market\" to analyze trends and opportunities", ko: "시장 스캔을 클릭하여 현재 추세와 기회를 분석하세요" },

  // Doctor
  "doctor.title": { zh: "环境诊断", en: "Environment Check", ko: "환경 진단" },
  "doctor.recheck": { zh: "重新检查", en: "Re-check", ko: "재확인" },
  "doctor.inkosJson": { zh: "inkos.json 配置", en: "inkos.json configuration", ko: "inkos.json 구성" },
  "doctor.projectEnv": { zh: "项目 .env 文件", en: "Project .env file", ko: "프로젝트 .env 파일" },
  "doctor.globalEnv": { zh: "全局 ~/.inkos/.env", en: "Global ~/.inkos/.env", ko: "전역 ~/.inkos/.env" },
  "doctor.booksDir": { zh: "书籍目录", en: "Books directory", ko: "책 디렉토리" },
  "doctor.llmApi": { zh: "LLM API 连接", en: "LLM API connectivity", ko: "LLM API 연결" },
  "doctor.connected": { zh: "已连接", en: "Connected", ko: "연결됨" },
  "doctor.failed": { zh: "失败", en: "Failed", ko: "실패" },
  "doctor.allPassed": { zh: "所有检查通过 — 环境健康", en: "All checks passed — environment is healthy", ko: "모든 검사 통과 — 환경 건강" },
  "doctor.someFailed": { zh: "部分检查失败 — 请查看配置", en: "Some checks failed — review configuration", ko: "일부 검사 실패 — 구성을 검토하세요" },

  // Genre extras
  "genre.createNew": { zh: "创建新题材", en: "Create New Genre", ko: "새 장르 만들기" },
  "genre.editGenre": { zh: "编辑", en: "Edit", ko: "편집" },
  "genre.deleteGenre": { zh: "删除", en: "Delete", ko: "삭제" },
  "genre.confirmDelete": { zh: "确认删除此题材？", en: "Delete this genre?", ko: "이 장르를 삭제하시겠습니까?" },
  "genre.chapterTypes": { zh: "章节类型", en: "Chapter Types", ko: "장 유형" },
  "genre.fatigueWords": { zh: "疲劳词", en: "Fatigue Words", ko: "피곤 단어" },
  "genre.numericalSystem": { zh: "数值系统", en: "Numerical System", ko: "숫자 시스템" },
  "genre.powerScaling": { zh: "力量等级", en: "Power Scaling", ko: "파워 스케일링" },
  "genre.eraResearch": { zh: "时代研究", en: "Era Research", ko: "시대 연구" },
  "genre.pacingRule": { zh: "节奏规则", en: "Pacing Rule", ko: "페이싱 규칙" },
  "genre.rules": { zh: "规则", en: "Rules", ko: "규칙" },
  "genre.saveChanges": { zh: "保存更改", en: "Save Changes", ko: "변경 사항 저장" },
  "genre.cancel": { zh: "取消", en: "Cancel", ko: "취소" },
  "genre.copyToProject": { zh: "复制到项目", en: "Copy to Project", ko: "프로젝트에 복사" },
  "genre.selectHint": { zh: "选择题材查看详情", en: "Select a genre to view details", ko: "장르를 선택하여 세부 정보를 보세요" },
  "genre.commaSeparated": { zh: "逗号分隔", en: "comma-separated", ko: "쉼표로 구분" },
  "genre.rulesMd": { zh: "规则（Markdown）", en: "Rules (Markdown)", ko: "규칙 (Markdown)" },

  // Config extras
  "config.modelRouting": { zh: "模型路由", en: "Model Routing", ko: "모델 라우팅" },
  "config.agent": { zh: "代理", en: "Agent", ko: "에이전트" },
  "config.baseUrl": { zh: "基础 URL", en: "Base URL", ko: "기본 URL" },
  "config.default": { zh: "默认", en: "default", ko: "기본값" },
  "config.optional": { zh: "可选", en: "optional", ko: "선택 사항" },
  "config.saveOverrides": { zh: "保存路由", en: "Save Overrides", ko: "오버라이드 저장" },
  "config.save": { zh: "保存", en: "Save", ko: "저장" },
  "config.saving": { zh: "保存中...", en: "Saving...", ko: "저장 중..." },
  "config.cancel": { zh: "取消", en: "Cancel", ko: "취소" },
  "config.edit": { zh: "编辑", en: "Edit", ko: "편집" },
  "config.enabled": { zh: "启用", en: "Enabled", ko: "사용 중" },
  "config.disabled": { zh: "禁用", en: "Disabled", ko: "사용 안 함" },

  // Truth Files extras
  "truth.title": { zh: "真相文件", en: "Truth Files", ko: "진실 파일" },
  "truth.edit": { zh: "编辑", en: "Edit", ko: "편집" },
  "truth.chars": { zh: "字", en: "chars", ko: "문자" },
  "truth.save": { zh: "保存", en: "Save", ko: "저장" },
  "truth.saving": { zh: "保存中...", en: "Saving...", ko: "저장 중..." },
  "truth.cancel": { zh: "取消", en: "Cancel", ko: "취소" },
  "truth.empty": { zh: "暂无文件", en: "No truth files", ko: "진실 파일이 없습니다" },
  "truth.noFiles": { zh: "暂无文件", en: "No truth files", ko: "진실 파일이 없습니다" },
  "truth.notFound": { zh: "文件未找到", en: "File not found", ko: "파일을 찾을 수 없습니다" },
  "truth.selectFile": { zh: "选择文件查看内容", en: "Select a file to view", ko: "파일을 선택하여 내용을 보세요" },
  "truth.selectHint": { zh: "选择文件查看内容", en: "Select a file to view", ko: "파일을 선택하여 내용을 보세요" },

  // Dashboard
  "dash.subtitle": { zh: "管理你的文学宇宙和 AI 辅助草稿。", en: "Manage your literary universe and AI-assisted drafts.", ko: "당신의 문학 우주와 AI 보조 초안을 관리하세요." },

  // Chapter Reader extras
  "reader.openingManuscript": { zh: "打开书稿中...", en: "Opening manuscript...", ko: "원고 열기 중..." },
  "reader.manuscriptPage": { zh: "书稿页", en: "Manuscript Page", ko: "원고 페이지" },
  "reader.minRead": { zh: "分钟阅读", en: "min read", ko: "분 독서" },
  "reader.endOfChapter": { zh: "本章完", en: "End of Chapter", ko: "이 장 끝" },

  // Daemon Control
  "daemon.title": { zh: "守护进程控制", en: "Daemon Control", ko: "데몬 제어" },
  "daemon.running": { zh: "运行中", en: "Running", ko: "실행 중" },
  "daemon.stopped": { zh: "已停止", en: "Stopped", ko: "중지됨" },
  "daemon.start": { zh: "启动", en: "Start", ko: "시작" },
  "daemon.stop": { zh: "停止", en: "Stop", ko: "정지" },
  "daemon.starting": { zh: "启动中...", en: "Starting...", ko: "시작 중..." },
  "daemon.stopping": { zh: "停止中...", en: "Stopping...", ko: "정지 중..." },
  "daemon.waitingEvents": { zh: "等待事件...", en: "Waiting for events...", ko: "이벤트 대기 중..." },
  "daemon.startHint": { zh: "启动守护进程查看事件", en: "Start the daemon to see events", ko: "이벤트를 보려면 데몬을 시작하세요" },
  "daemon.eventLog": { zh: "事件日志", en: "Event Log", ko: "이벤트 로그" },

  // Config extras (labels)
  "config.temperature": { zh: "温度", en: "Temperature", ko: "온도" },
  "config.maxTokens": { zh: "最大令牌数", en: "Max Tokens", ko: "최대 토큰" },
  "config.stream": { zh: "流式输出", en: "Stream", ko: "스트림" },
  "config.chinese": { zh: "中文", en: "Chinese", ko: "중국어" },
  "config.english": { zh: "英文", en: "English", ko: "영어" },
  "config.korean": { zh: "韩语", en: "Korean", ko: "한국어" },

  // BookCreate extras
  "create.platform": { zh: "平台", en: "Platform", ko: "플랫폼" },

  // Common
  "common.save": { zh: "保存", en: "Save", ko: "저장" },
  "common.cancel": { zh: "取消", en: "Cancel", ko: "취소" },
  "common.delete": { zh: "删除", en: "Delete", ko: "삭제" },
  "common.edit": { zh: "编辑", en: "Edit", ko: "편집" },
  "common.error": { zh: "错误", en: "Error", ko: "오류" },
  "common.loading": { zh: "加载中...", en: "Loading...", ko: "로딩 중..." },
  "common.refresh": { zh: "刷新", en: "Refresh", ko: "새로고침" },
  "common.enterCommand": { zh: "输入指令...", en: "Enter command...", ko: "명령 입력..." },
  "chapter.readyForReview": { zh: "待审核", en: "Ready for Review", ko: "검토 대기" },
  "chapter.approved": { zh: "已通过", en: "Approved", ko: "승인됨" },
  "chapter.drafted": { zh: "草稿", en: "Drafted", ko: "초안" },
  "chapter.needsRevision": { zh: "需修订", en: "Needs Revision", ko: "수정 필요" },
  "chapter.imported": { zh: "已导入", en: "Imported", ko: "가져옴" },
  "chapter.auditFailed": { zh: "审计失败", en: "Audit Failed", ko: "감사 실패" },
  "chapter.label": { zh: "第{n}章", en: "Chapter {n}", ko: "{n}장" },
  "common.exportSuccess": { zh: "已导出到项目目录", en: "Exported to project directory", ko: "프로젝트 디렉토리에 내보내기 완료" },
  "common.exportFormat": { zh: "导出格式", en: "Export format", ko: "내보내기 형식" },
  "logs.title": { zh: "日志", en: "Logs", ko: "로그" },
  "logs.empty": { zh: "暂无日志", en: "No log entries yet", ko: "아직 로그 항목이 없습니다" },
  "logs.showingRecent": { zh: "当前展示最近日志记录。", en: "Showing recent log entries.", ko: "최근 로그 항목을 보여주고 있습니다." },
} as const;

export type StringKey = keyof typeof strings;
export type TFunction = (key: StringKey) => string;

export function useI18n() {
  const { data } = useApi<{ language: string }>("/project");
  const lang: Lang = data?.language === "en" ? "en" : data?.language === "ko" ? "ko" : "zh";

  function t(key: StringKey): string {
    return strings[key][lang];
  }

  return { t, lang };
}
