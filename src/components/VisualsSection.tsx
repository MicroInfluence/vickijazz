"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS, GalleryItem } from "@/data/vickyjazz";

export function VisualsSection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const activeLightbox: GalleryItem | null =
    lightboxIdx !== null ? GALLERY_ITEMS[lightboxIdx] : null;

  // Keyboard navigation for Cinema Lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) =>
          i === null ? null : (i + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null
            ? null
            : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx]);

  return (
    <>
      <section id="visuals" className="relative pt-32 pb-24 sm:pt-36 sm:pb-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-14">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-[11px] tracking-[0.26em] text-[#e10600]">
                  03
                </span>
                <span className="h-[1px] w-8 bg-[#f5f4f0]/20" />
                <span className="font-mono text-[11px] tracking-[0.26em] text-[#9d9b95] uppercase">
                  CONTACT SHEET · PRESS & STAGE ARCHIVE
                </span>
              </div>
              <h1 className="font-editorial text-5xl sm:text-7xl font-medium tracking-[-0.03em] leading-[0.95] text-[#f5f4f0]">
                Visual <span className="italic font-normal">Atmosphere</span>
              </h1>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#9d9b95]">
              Monochrome 35mm contact sheets from live arenas and midnight studio
              sessions. Hover any plate to reveal original stage color, or click to inspect
              full-frame.
            </p>
          </div>

          {/* Asymmetric Editorial Contact Sheet Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
            {/* Featured Large Stage Photo */}
            <button
              id="gallery-card-0"
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="group relative md:col-span-5 overflow-hidden bg-[#0b0b0d] text-left cursor-pointer aspect-[4/5]"
            >
              <img
                src={GALLERY_ITEMS[0].image}
                alt={GALLERY_ITEMS[0].title}
                className="h-full w-full object-cover object-top photo-noir group-hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 50%, rgba(5,5,5,0.9) 100%)",
                }}
              />
              <div className="absolute top-4 right-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[#050505]/80 p-2 text-[#f5f4f0]">
                <Expand className="h-3.5 w-3.5" />
              </div>
              <div className="absolute bottom-5 left-5 right-5">
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#e10600] uppercase">
                  PLATE 01 · {GALLERY_ITEMS[0].year}
                </p>
                <p className="mt-1 font-editorial text-2xl text-[#f5f4f0]">
                  {GALLERY_ITEMS[0].title}
                </p>
                <p className="mt-1 text-xs text-[#9d9b95]">
                  {GALLERY_ITEMS[0].credit}
                </p>
              </div>
            </button>

            {/* Live Brass & Band Spotlight */}
            <button
              id="gallery-card-1"
              type="button"
              onClick={() => setLightboxIdx(1)}
              className="group relative md:col-span-7 overflow-hidden bg-[#0b0b0d] text-left cursor-pointer aspect-[4/3] md:aspect-auto md:h-full"
            >
              <img
                src={GALLERY_ITEMS[1].image}
                alt={GALLERY_ITEMS[1].title}
                className="h-full w-full object-cover object-top photo-noir group-hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 48%, rgba(5,5,5,0.9) 100%)",
                }}
              />
              <div className="absolute top-4 right-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[#050505]/80 p-2 text-[#f5f4f0]">
                <Expand className="h-3.5 w-3.5" />
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] text-[#e10600] uppercase">
                    PLATE 02 · {GALLERY_ITEMS[1].year}
                  </p>
                  <p className="mt-1 font-editorial text-2xl text-[#f5f4f0]">
                    {GALLERY_ITEMS[1].title}
                  </p>
                </div>
                <span className="hidden sm:inline font-mono text-[10px] tracking-[0.18em] text-[#9d9b95] uppercase">
                  {GALLERY_ITEMS[1].credit}
                </span>
              </div>
            </button>

            {/* Editorial Contact Sheet Plates */}
            {GALLERY_ITEMS.slice(2).map((item, idx) => {
              const realIdx = idx + 2;
              const plateNumber = String(realIdx + 1).padStart(2, "0");
              return (
                <button
                  key={item.id}
                  id={`gallery-card-${realIdx}`}
                  type="button"
                  onClick={() => setLightboxIdx(realIdx)}
                  className="group relative sm:col-span-6 md:col-span-3 overflow-hidden bg-[#0b0b0d] text-left cursor-pointer aspect-[4/5]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover object-top photo-noir group-hover:scale-[1.04]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 52%, rgba(5,5,5,0.92) 100%)",
                    }}
                  />
                  <div className="absolute top-4 right-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[#050505]/80 p-2 text-[#f5f4f0]">
                    <Expand className="h-3.5 w-3.5" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="font-mono text-[9px] tracking-[0.22em] text-[#e10600] uppercase">
                      PLATE {plateNumber} · {item.year}
                    </p>
                    <p className="mt-0.5 font-editorial text-xl text-[#f5f4f0]">
                      {item.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* CINEMA PHOTO LIGHTBOX */}
      <AnimatePresence>
        {activeLightbox && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050505]/95 p-6 sm:p-10 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.24em] text-[#9d9b95] uppercase">
                PLATE {String(lightboxIdx + 1).padStart(2, "0")} /{" "}
                {String(GALLERY_ITEMS.length).padStart(2, "0")} ·{" "}
                {activeLightbox.credit}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-[#f5f4f0] uppercase hover:text-[#e10600] cursor-pointer"
              >
                <span>Close</span>
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center my-6 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + GALLERY_ITEMS.length) %
                      GALLERY_ITEMS.length
                  )
                }
                className="absolute left-0 sm:left-4 z-10 border border-[#f5f4f0]/15 bg-[#050505]/80 p-3 text-[#f5f4f0] hover:border-[#f5f4f0]/50 cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <img
                src={activeLightbox.image}
                alt={activeLightbox.title}
                className="max-h-[72vh] max-w-[85vw] object-contain shadow-[0_30px_90px_rgba(0,0,0,0.95)]"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % GALLERY_ITEMS.length)
                }
                className="absolute right-0 sm:right-4 z-10 border border-[#f5f4f0]/15 bg-[#050505]/80 p-3 text-[#f5f4f0] hover:border-[#f5f4f0]/50 cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mx-auto max-w-2xl text-center">
              <p className="font-editorial text-2xl sm:text-3xl text-[#f5f4f0]">
                {activeLightbox.title}
              </p>
              <p className="mt-1 text-sm text-[#9d9b95]">{activeLightbox.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
