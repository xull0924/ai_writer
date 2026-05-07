import { useState } from "react";

export function LanguageSelector({ onSelect }: { onSelect: (lang: "zh" | "en" | "ko") => void }) {
  const [hovering, setHovering] = useState<"zh" | "en" | "ko" | null>(null);
  const [selected, setSelected] = useState<"zh" | "en" | "ko" | null>(null);

  const handleSelect = (lang: "zh" | "en" | "ko") => {
    setSelected(lang);
    // Brief pause for the selection animation before transitioning
    setTimeout(() => onSelect(lang), 400);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-8">
      {/* Logo — cinematic scale */}
      <div className="mb-16 text-center">
        <div className="flex items-baseline justify-center gap-1.5 mb-4">
          <span className="font-serif text-6xl italic text-primary">Ink</span>
          <span className="text-5xl font-semibold tracking-tight text-foreground">OS</span>
        </div>
        <div className="text-base text-muted-foreground tracking-widest uppercase">Studio</div>
      </div>

      {/* Language cards — generous, distinct, immersive */}
      <div className="flex gap-6 mb-16">
        <button
          onClick={() => handleSelect("zh")}
          onMouseEnter={() => setHovering("zh")}
          onMouseLeave={() => setHovering(null)}
          className={`group w-72 border rounded-lg p-8 text-left transition-all duration-300 ${
            selected === "zh"
              ? "border-primary bg-primary/10 scale-[1.02]"
              : hovering === "zh"
                ? "border-primary/50 bg-card"
                : "border-border bg-card/50"
          }`}
        >
          <div className="font-serif text-3xl mb-4 text-foreground">中文创作</div>
          <div className="text-sm text-foreground/70 leading-relaxed mb-4">
            玄幻 · 仙侠 · 都市 · 恐怖
          </div>
          <div className="text-xs text-muted-foreground">
            番茄小说 · 起点中文网
          </div>
        </button>

        <button
          onClick={() => handleSelect("en")}
          onMouseEnter={() => setHovering("en")}
          onMouseLeave={() => setHovering(null)}
          className={`group w-72 border rounded-lg p-8 text-left transition-all duration-300 ${
            selected === "en"
              ? "border-primary bg-primary/10 scale-[1.02]"
              : hovering === "en"
                ? "border-primary/50 bg-card"
                : "border-border bg-card/50"
          }`}
        >
          <div className="font-serif text-3xl italic mb-4 text-foreground">English Writing</div>
          <div className="text-sm text-foreground/70 leading-relaxed mb-4">
            LitRPG · Progression · Romantasy · Sci-Fi
          </div>
          <div className="text-xs text-muted-foreground">
            Royal Road · Kindle Unlimited
          </div>
        </button>

        <button
          onClick={() => handleSelect("ko")}
          onMouseEnter={() => setHovering("ko")}
          onMouseLeave={() => setHovering(null)}
          className={`group w-72 border rounded-lg p-8 text-left transition-all duration-300 ${
            selected === "ko"
              ? "border-primary bg-primary/10 scale-[1.02]"
              : hovering === "ko"
                ? "border-primary/50 bg-card"
                : "border-border bg-card/50"
          }`}
        >
          <div className="font-serif text-3xl mb-4 text-foreground">한국어 창작</div>
          <div className="text-sm text-foreground/70 leading-relaxed mb-4">
            판타지 · 로맨스 · 무협 · 공포
          </div>
          <div className="text-xs text-muted-foreground">
            카카오웹툰 · 네이버 시리즈
          </div>
        </button>
      </div>

      <div className="text-sm text-muted-foreground">
        可在设置中更改 · Can be changed in Settings · 설정에서 변경 가능
      </div>
    </div>
  );
}
