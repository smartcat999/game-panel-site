"use client";

export interface CompressedImage {
  id: string;
  file: File;
  previewUrl: string;
  originalSize: number;
  compressedSize: number;
  width: number;
  height: number;
}

const MAX_RAW_BYTES = 20 * 1024 * 1024; // 20 MB raw input guard
const TARGET_MAX_BYTES = 380 * 1024; // Aim for <= 380 KB per screenshot
const MAX_DIMENSION = 1600;
const FALLBACK_DIMENSION = 1200;

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function loadImageElement(file: File): Promise<{ width: number; height: number; draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void; cleanup: () => void }> {
  if (typeof createImageBitmap === "function") {
    return createImageBitmap(file).then((bitmap) => ({
      width: bitmap.width,
      height: bitmap.height,
      draw: (ctx, w, h) => ctx.drawImage(bitmap, 0, 0, w, h),
      cleanup: () => bitmap.close(),
    }));
  }

  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      resolve({
        width: img.naturalWidth,
        height: img.naturalHeight,
        draw: (ctx, w, h) => ctx.drawImage(img, 0, 0, w, h),
        cleanup: () => URL.revokeObjectURL(url),
      });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("无法读取该图片，请换一张常见格式（PNG/JPG/WebP）"));
    };
    img.src = url;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement, mime: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mime, quality);
  });
}

export async function compressFeedbackImage(file: File): Promise<CompressedImage> {
  if (!file.type.startsWith("image/")) {
    throw new Error("仅支持上传图片文件（PNG / JPG / WebP）");
  }
  if (file.size > MAX_RAW_BYTES) {
    throw new Error("单张原图不能超过 20 MB");
  }

  const decoded = await loadImageElement(file);
  try {
    const calcDims = (maxSide: number) => {
      const longest = Math.max(decoded.width, decoded.height);
      const scale = longest > maxSide ? maxSide / longest : 1;
      return {
        w: Math.max(1, Math.round(decoded.width * scale)),
        h: Math.max(1, Math.round(decoded.height * scale)),
      };
    };

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("浏览器不支持图片压缩，请重试");

    const render = (maxSide: number, fillWhite: boolean) => {
      const { w, h } = calcDims(maxSide);
      canvas.width = w;
      canvas.height = h;
      if (fillWhite) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      decoded.draw(ctx, w, h);
      return { w, h };
    };

    // Detect whether browser supports WebP encoding
    let dims = render(MAX_DIMENSION, false);
    let bestBlob = await canvasToBlob(canvas, "image/webp", 0.82);
    const targetMime = bestBlob && bestBlob.type === "image/webp" ? "image/webp" : "image/jpeg";

    if (targetMime === "image/jpeg") {
      dims = render(MAX_DIMENSION, true);
      bestBlob = await canvasToBlob(canvas, "image/jpeg", 0.82);
    }

    // Progressively compress large screenshots down to <= TARGET_MAX_BYTES
    const qualitySteps = [0.72, 0.62, 0.52];
    for (const q of qualitySteps) {
      if (bestBlob && bestBlob.size <= TARGET_MAX_BYTES) break;
      const next = await canvasToBlob(canvas, targetMime, q);
      if (next && (!bestBlob || next.size < bestBlob.size)) {
        bestBlob = next;
      }
    }

    // If still larger than target, downscale max dimension once more
    if (bestBlob && bestBlob.size > TARGET_MAX_BYTES && Math.max(decoded.width, decoded.height) > FALLBACK_DIMENSION) {
      dims = render(FALLBACK_DIMENSION, targetMime === "image/jpeg");
      const smaller = await canvasToBlob(canvas, targetMime, 0.68);
      if (smaller && smaller.size < bestBlob.size) {
        bestBlob = smaller;
      }
    }

    // If original small image is already smaller than re-encoded output, keep original
    const useOriginal =
      !bestBlob ||
      (file.size <= TARGET_MAX_BYTES &&
        bestBlob.size >= file.size &&
        ["image/png", "image/jpeg", "image/webp"].includes(file.type));

    const finalBlob: Blob = useOriginal || !bestBlob ? file : bestBlob;
    const ext =
      finalBlob.type === "image/webp"
        ? "webp"
        : finalBlob.type === "image/png"
          ? "png"
          : "jpg";
    const baseName = file.name.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 24) || "screenshot";
    const finalFile = new File([finalBlob], `${baseName}.${ext}`, {
      type: finalBlob.type || "image/jpeg",
      lastModified: Date.now(),
    });

    return {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      file: finalFile,
      previewUrl: URL.createObjectURL(finalFile),
      originalSize: file.size,
      compressedSize: finalFile.size,
      width: dims.w,
      height: dims.h,
    };
  } finally {
    decoded.cleanup();
  }
}
