"use client";

import { MediaPreview } from "@/components/MediaPreview";
import type { ProjectItem } from "@/lib/types";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

const covers = [
  { cover: "#f4c4d4", spine: "#c45c7a", ink: "#6a3348", paper: "#fff4f8" },
  { cover: "#f7e6c4", spine: "#c9a07e", ink: "#6a5346", paper: "#fff8ee" },
  { cover: "#dce8f4", spine: "#7db8cc", ink: "#3f5c68", paper: "#f4faff" },
  { cover: "#e4d8f0", spine: "#a890cc", ink: "#524868", paper: "#f8f4ff" },
  { cover: "#dceee4", spine: "#7db894", ink: "#3d5a48", paper: "#f4fbf6" },
];

export function ProjectLibrary({ projects }: { projects: ProjectItem[] }) {
  const [open, setOpen] = useState<ProjectItem | null>(null);
  const reduce = useReducedMotion();

  return (
    <div className="library-wrap relative min-h-[80vh] overflow-hidden">
      <div className="library-margin" />
      <div className="relative z-[2] px-4 py-8 sm:px-8 lg:px-12">
        <p className="text-center font-serif text-xs uppercase tracking-[0.35em] text-[#c45c7a]">ciaa library</p>
        <h1 className="journal-title mt-1 text-center text-5xl sm:text-7xl">Project</h1>
        <div className="mx-auto mt-4 max-w-lg rounded-md border border-[#e8c8b8] bg-[#fff8f1]/90 px-4 py-2 text-center shadow-sm">
          <p className="font-serif text-sm italic text-[#8a5348]">
            Koleksi cerita di rak buku: judul, catatan, dan sampul kalau ada.
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="mx-auto mt-14 flex max-w-sm flex-col items-center">
            <div className="story-book pointer-events-none" style={{ ["--book-cover" as string]: "#f4c4d4", ["--book-spine" as string]: "#c45c7a" }}>
              <div className="story-book-spine" />
              <div className="story-book-cover grid place-items-center px-4 text-center">
                <p className="font-script text-3xl text-[#c45c7a]">kosong</p>
                <p className="mt-2 text-[11px] font-bold uppercase tracking-wider text-[#a05d76]">belum ada project</p>
              </div>
            </div>
            <p className="mt-6 text-center font-serif italic text-[#b56b86]">Rak masih menunggu cerita pertamanya.</p>
          </div>
        ) : (
          <div className="library-shelf mx-auto mt-12 max-w-5xl">
            <div className="flex flex-wrap items-end justify-center gap-6 px-4 pb-3 pt-6 sm:gap-8">
              {projects.map((project, i) => {
                const theme = covers[i % covers.length];
                return (
                  <motion.button
                    key={project.id}
                    type="button"
                    onClick={() => setOpen(project)}
                    className="story-book text-left"
                    style={{
                      ["--book-cover" as string]: theme.cover,
                      ["--book-spine" as string]: theme.spine,
                      ["--book-ink" as string]: theme.ink,
                    }}
                    animate={reduce ? undefined : { y: [0, i % 2 === 0 ? -6 : -10, 0] }}
                    transition={{ duration: 4.2 + (i % 4) * 0.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.08 }}
                    whileHover={reduce ? undefined : { y: -16, rotate: i % 2 === 0 ? -2 : 2 }}
                  >
                    <div className="story-book-spine" />
                    <div className="story-book-cover">
                      <div className="flex h-full flex-col items-center justify-center px-3 text-center">
                        <span className="font-script text-4xl" style={{ color: theme.spine }}>
                          {project.title.slice(0, 1).toUpperCase()}
                        </span>
                        <span className="mt-3 font-serif text-sm font-bold leading-snug" style={{ color: theme.ink }}>
                          {project.title}
                        </span>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
            <div className="library-plank" />
          </div>
        )}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#6a3348]/45 p-4" onClick={() => setOpen(null)}>
          <div className="open-book w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            <div className="open-book-spine" />
            <div className="grid min-h-[320px] md:grid-cols-2">
              <div className="open-book-page left-page">
                {open.image ? (
                  <MediaPreview src={open.image} alt={open.title} className="h-full min-h-[220px] w-full" contain />
                ) : (
                  <div className="grid h-full min-h-[220px] place-items-center">
                    <p className="font-script text-6xl text-[#c45c7a]">{open.title.slice(0, 1).toUpperCase()}</p>
                  </div>
                )}
              </div>
              <div className="open-book-page right-page">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-serif text-2xl font-bold leading-tight text-[#6a3348]">{open.title}</h2>
                  <button onClick={() => setOpen(null)} className="shrink-0 rounded-full bg-[#fff0f4] px-3 py-1 text-sm font-bold text-[#c45c7a]">
                    Tutup
                  </button>
                </div>
                <p className="mt-4 whitespace-pre-wrap font-serif text-sm leading-7 text-[#8a5348]">
                  {open.description || "Belum ada deskripsi."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
