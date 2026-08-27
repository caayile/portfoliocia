"use client";

import { withBase } from "@/lib/paths";
import { useEffect, useRef, useState } from "react";

export function isPdfUrl(url: string) {
  return /\.pdf($|\?)/i.test(url) || url.toLowerCase().includes("application/pdf");
}

export function MediaPreview({
  src,
  alt,
  className = "",
  contain = false,
}: {
  src: string;
  alt: string;
  className?: string;
  contain?: boolean;
}) {
  const url = withBase(src);
  if (!src) return null;
  if (isPdfUrl(src)) {
    return <PdfThumb src={url} className={className} contain={contain} />;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={url} alt={alt} className={`${className} ${contain ? "object-contain" : "object-cover"}`} />
  );
}

function toAbsoluteUrl(src: string) {
  if (/^https?:\/\//i.test(src)) return src;
  if (typeof window === "undefined") return src;
  return new URL(src, window.location.origin).toString();
}

function PdfThumb({ src, className, contain }: { src: string; className: string; contain: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let loadingTask: import("pdfjs-dist").PDFDocumentLoadingTask | null = null;

    (async () => {
      try {
        setFailed(false);
        setReady(false);
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = withBase("/pdf.worker.min.mjs");
        loadingTask = pdfjs.getDocument({ url: toAbsoluteUrl(src) });
        const pdf = await loadingTask.promise;
        if (cancelled) return;
        const page = await pdf.getPage(1);
        const viewport = page.getViewport({ scale: 1.6 });
        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;
        const context = canvas.getContext("2d");
        if (!context) return;
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await page.render({ canvas, canvasContext: context, viewport }).promise;
        if (!cancelled) setReady(true);
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      loadingTask?.destroy?.().catch(() => {});
    };
  }, [src]);

  if (failed) {
    return (
      <a
        href={src}
        target="_blank"
        rel="noreferrer"
        className={`grid place-items-center bg-[var(--theme-paper)] text-sm font-bold text-[var(--theme-accent)] ${className}`}
      >
        Buka PDF
      </a>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#fff7fb] ${className}`}>
      {!ready && (
        <div className="absolute inset-0 grid place-items-center text-sm font-bold text-[var(--theme-accent)]">
          Memuat pratinjau...
        </div>
      )}
      <canvas
        ref={canvasRef}
        className={`h-full w-full ${contain ? "object-contain" : "object-cover"} ${ready ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
