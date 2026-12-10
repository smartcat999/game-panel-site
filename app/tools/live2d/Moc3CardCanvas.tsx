"use client";

import { useEffect, useRef, useState } from "react";
import { FolderOpen, Link2, Loader2, Sparkles } from "lucide-react";

interface Moc3CardCanvasProps {
  modelSource: string | File[] | null;
  onSelectFiles: (files: File[]) => void;
  onSelectUrl: (url: string) => void;
  onModelReady?: (info: { name: string }) => void;
}

interface PixiLive2DWindow extends Window {
  PIXI?: {
    Application: new (opts: Record<string, unknown>) => {
      stage: { addChild: (c: unknown) => void; removeChildren: () => void };
      renderer: { resize: (w: number, h: number) => void };
      destroy: (removeView?: boolean) => void;
    };
    live2d?: {
      Live2DModel: {
        from: (
          src: unknown,
          opts?: Record<string, unknown>
        ) => Promise<{
          width: number;
          height: number;
          internalModel?: { width?: number; height?: number; originalWidth?: number; originalHeight?: number };
          x: number;
          y: number;
          scale: { set: (s: number) => void };
          anchor: { set: (x: number, y: number) => void };
          interactive: boolean;
          on: (event: string, fn: () => void) => void;
          motion?: (group: string) => void;
          expression?: () => void;
          focus?: (x: number, y: number) => void;
        }>;
      };
    };
  };
  Live2DCubismCore?: unknown;
}

const SAMPLE_MODEL_URL =
  "https://cdn.jsdelivr.net/gh/guansss/pixi-live2d-display/test/assets/haru/haru_greeter_t03.model3.json";

function loadScriptOnce(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === "1") {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error(`加载失败: ${src}`)), { once: true });
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    s.onload = () => {
      s.dataset.loaded = "1";
      resolve();
    };
    s.onerror = () => reject(new Error(`加载失败: ${src}`));
    document.head.appendChild(s);
  });
}

async function ensureCubismRuntime(): Promise<PixiLive2DWindow["PIXI"]> {
  await loadScriptOnce("https://cubism.live2d.com/sdk-web/cubismcore/live2dcubismcore.min.js");
  await loadScriptOnce("https://cdn.jsdelivr.net/npm/pixi.js@6.5.10/dist/browser/pixi.min.js");
  await loadScriptOnce("https://cdn.jsdelivr.net/npm/pixi-live2d-display@0.4.0/dist/cubism4.min.js");
  const w = window as unknown as PixiLive2DWindow;
  if (!w.PIXI?.live2d?.Live2DModel) {
    throw new Error("Live2D 运行时初始化失败，请检查网络连接");
  }
  return w.PIXI;
}

async function buildLocalModelSettings(files: File[]): Promise<{ settings: Record<string, unknown>; urls: string[]; name: string }> {
  const modelJsonFile = files.find((f) => f.name.endsWith(".model3.json"));
  if (!modelJsonFile) {
    throw new Error("所选文件夹中未找到 .model3.json 配置文件，请拖入完整的 Live2D 模型文件夹");
  }

  const rawText = await modelJsonFile.text();
  const json = JSON.parse(rawText) as Record<string, unknown>;
  const blobUrls: string[] = [];

  // Map normalized relative paths & basenames to Blob URLs
  const fileMap = new Map<string, string>();
  for (const file of files) {
    const url = URL.createObjectURL(file);
    blobUrls.push(url);
    const rel = (file.webkitRelativePath || file.name).replace(/\\/g, "/");
    fileMap.set(file.name.toLowerCase(), url);
    fileMap.set(rel.toLowerCase(), url);
    // Strip leading folder name (e.g. "haru/haru.moc3" -> "haru.moc3")
    const slash = rel.indexOf("/");
    if (slash > 0) {
      fileMap.set(rel.slice(slash + 1).toLowerCase(), url);
    }
  }

  const resolveRef = (ref: string): string => {
    const clean = ref.replace(/^\.\//, "").replace(/\\/g, "/").toLowerCase();
    const base = clean.split("/").pop() || clean;
    return fileMap.get(clean) || fileMap.get(base) || ref;
  };

  const refs = (json.FileReferences || {}) as Record<string, unknown>;
  if (typeof refs.Moc === "string") refs.Moc = resolveRef(refs.Moc);
  if (typeof refs.Physics === "string") refs.Physics = resolveRef(refs.Physics);
  if (typeof refs.Pose === "string") refs.Pose = resolveRef(refs.Pose);
  if (typeof refs.DisplayInfo === "string") refs.DisplayInfo = resolveRef(refs.DisplayInfo);
  if (Array.isArray(refs.Textures)) {
    refs.Textures = refs.Textures.map((t) => (typeof t === "string" ? resolveRef(t) : t));
  }
  if (Array.isArray(refs.Expressions)) {
    refs.Expressions = refs.Expressions.map((exp: Record<string, unknown>) => ({
      ...exp,
      File: typeof exp.File === "string" ? resolveRef(exp.File) : exp.File,
    }));
  }
  if (refs.Motions && typeof refs.Motions === "object") {
    const motions = refs.Motions as Record<string, Array<Record<string, unknown>>>;
    for (const group of Object.keys(motions)) {
      if (Array.isArray(motions[group])) {
        motions[group] = motions[group].map((m) => ({
          ...m,
          File: typeof m.File === "string" ? resolveRef(m.File) : m.File,
        }));
      }
    }
  }

  json.FileReferences = refs;
  json.url = URL.createObjectURL(new Blob([JSON.stringify(json)], { type: "application/json" }));
  blobUrls.push(json.url as string);

  return {
    settings: json,
    urls: blobUrls,
    name: modelJsonFile.name.replace(/\.model3\.json$/i, ""),
  };
}

export function Moc3CardCanvas({
  modelSource,
  onSelectFiles,
  onSelectUrl,
  onModelReady,
}: Moc3CardCanvasProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const stageHostRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const onModelReadyRef = useRef(onModelReady);
  onModelReadyRef.current = onModelReady;

  const [urlInput, setUrlInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const stageHost = stageHostRef.current;
    if (!modelSource || !stageHost || !hostRef.current) return;
    let cancelled = false;
    let app: { destroy: (removeView?: boolean) => void; renderer: { resize: (w: number, h: number) => void } } | null = null;
    let revokedUrls: string[] = [];
    let ro: ResizeObserver | null = null;
    let onPointerMove: ((e: PointerEvent) => void) | null = null;

    const mount = async () => {
      setLoading(true);
      setError(null);
      try {
        const PIXI = await ensureCubismRuntime();
        if (cancelled || !PIXI || !stageHostRef.current || !hostRef.current) return;

        // Always create a brand-new canvas so PixiJS never inherits a lost WebGL context!
        stageHostRef.current.innerHTML = "";
        const canvas = document.createElement("canvas");
        canvas.className = "block h-full w-full";
        stageHostRef.current.appendChild(canvas);

        const rect = hostRef.current.getBoundingClientRect();
        const pixiApp = new PIXI.Application({
          view: canvas,
          width: Math.max(200, Math.round(rect.width)),
          height: Math.max(260, Math.round(rect.height)),
          backgroundAlpha: 0,
          antialias: true,
          autoDensity: true,
          resolution: Math.min(window.devicePixelRatio || 1, 2),
        });
        app = pixiApp;

        let loadArg: unknown = modelSource;
        let modelName = "Live2D 模型";
        if (Array.isArray(modelSource)) {
          const built = await buildLocalModelSettings(modelSource);
          loadArg = built.settings;
          revokedUrls = built.urls;
          modelName = built.name;
        } else {
          const seg = modelSource.split("/").pop() || "Live2D";
          modelName = seg.replace(/\.model3\.json$/i, "");
        }

        const model = await PIXI.live2d!.Live2DModel.from(loadArg, { autoInteract: false });
        if (cancelled) return;

        // Cache unscaled natural dimensions ONCE before calling scale.set()!
        const natW = model.internalModel?.originalWidth || model.internalModel?.width || model.width || 1000;
        const natH = model.internalModel?.originalHeight || model.internalModel?.height || model.height || 1400;

        const fitModel = () => {
          if (!hostRef.current) return;
          const r = hostRef.current.getBoundingClientRect();
          const w = Math.max(200, Math.round(r.width));
          const h = Math.max(260, Math.round(r.height));
          pixiApp.renderer.resize(w, h);
          const scale = Math.min((w * 1.18) / natW, (h * 1.15) / natH);
          model.scale.set(scale);
          model.anchor.set(0.5, 0.5);
          model.x = w * 0.5;
          model.y = h * 0.58;
        };

        pixiApp.stage.addChild(model);
        fitModel();

        model.interactive = true;
        model.on("pointertap", () => {
          try {
            model.expression?.();
            model.motion?.("TapBody");
          } catch {
            // Optional motion groups vary by model
          }
        });

        onPointerMove = (e: PointerEvent) => {
          if (!hostRef.current) return;
          const r = hostRef.current.getBoundingClientRect();
          model.focus?.(e.clientX - r.left, e.clientY - r.top);
        };
        window.addEventListener("pointermove", onPointerMove, { passive: true });

        ro = new ResizeObserver(fitModel);
        ro.observe(hostRef.current);

        onModelReadyRef.current?.({ name: modelName });
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "模型加载失败，请确认包含 .model3.json 与 .moc3 文件");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void mount();

    return () => {
      cancelled = true;
      if (onPointerMove) window.removeEventListener("pointermove", onPointerMove);
      ro?.disconnect();
      try {
        app?.destroy(true);
      } catch {
        // Ignore teardown errors if context was already lost
      }
      stageHost.innerHTML = "";
      revokedUrls.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [modelSource]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const list = Array.from(e.dataTransfer.files || []);
    if (list.length > 0) onSelectFiles(list);
  };

  return (
    <div
      ref={hostRef}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_30%,#1e2942_0%,#0e1422_62%,#080c15_100%)]"
    >
      <div ref={stageHostRef} className={`h-full w-full ${modelSource ? "opacity-100" : "opacity-0"}`} />

      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-[#0a0f1c]/75 backdrop-blur-sm">
          <Loader2 className="h-7 w-7 animate-spin text-[#f0ad42]" />
          <span className="text-xs font-semibold text-[#e2e8f0]">正在载入 Live2D 模型…</span>
        </div>
      )}

      {!modelSource && !loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#f0ad42]/40 bg-[#f0ad42]/12 text-[#f7cb75] shadow-[0_0_28px_rgba(240,173,66,0.22)]">
            <Sparkles className="h-6 w-6" />
          </div>
          <h3 className="mt-4 font-serif text-xl font-black text-[#faf5ea]">导入你的 Live2D 角色</h3>
          <p className="mt-2 max-w-[26ch] text-xs leading-5 text-[#94a3b8]">
            支持标准 Cubism 4（<code className="text-[#f7cb75]">.moc3</code> +{" "}
            <code className="text-[#f7cb75]">.model3.json</code>），纯浏览器本地渲染，不上传服务器。
          </p>

          <div className="mt-5 flex w-full max-w-[260px] flex-col gap-2.5">
            <button
              type="button"
              onClick={() => onSelectUrl(SAMPLE_MODEL_URL)}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#f0ad42] px-4 text-xs font-extrabold text-[#161006] shadow-[0_8px_22px_rgba(240,173,66,0.3)] transition hover:brightness-110"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>一键试玩官方 Live2D 典藏模型</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-white/18 bg-white/[0.06] px-4 text-xs font-bold text-[#e2e8f0] transition hover:border-[#f0ad42] hover:text-white"
            >
              <FolderOpen className="h-3.5 w-3.5 text-[#f0ad42]" />
              <span>选择本地 Live2D 模型文件夹</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              multiple
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              {...({ webkitdirectory: "", directory: "" } as any)}
              className="hidden"
              onChange={(e) => {
                const files = Array.from(e.target.files || []);
                if (files.length > 0) onSelectFiles(files);
              }}
            />

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const trimmed = urlInput.trim();
                if (trimmed) onSelectUrl(trimmed);
              }}
              className="mt-1 flex items-center gap-1.5"
            >
              <div className="relative flex-1">
                <Link2 className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#64748b]" />
                <input
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="粘贴 .model3.json 链接"
                  className="h-9 w-full rounded-xl border border-white/14 bg-black/40 pr-2.5 pl-8 text-[11px] text-white placeholder:text-[#64748b] focus:border-[#f0ad42] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="h-9 shrink-0 rounded-xl border border-white/15 bg-white/10 px-3 text-[11px] font-bold text-white hover:bg-white/20"
              >
                载入
              </button>
            </form>
          </div>
        </div>
      )}

      {error && (
        <div className="absolute right-4 bottom-16 left-4 rounded-xl border border-rose-400/40 bg-rose-950/90 px-3 py-2 text-center text-[11px] text-rose-200 backdrop-blur-md">
          {error}
        </div>
      )}
    </div>
  );
}
