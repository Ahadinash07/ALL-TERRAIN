"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { PROJECT_GALLERY, type ProjectImage } from "@/data/site-data";
import { scrollToEstimate } from "@/lib/estimate-bridge";

const CATEGORIES = [
  "All Projects",
  "Tree Removal",
  "Trimming & Rigging",
  "Cleanup & Wood Chips",
] as const;

type GalleryCategory = (typeof CATEGORIES)[number];

export function ProjectGallery() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("All Projects");
  const [lightboxItem, setLightboxItem] = useState<ProjectImage | null>(null);

  const filteredProjects =
    selectedCategory === "All Projects"
      ? PROJECT_GALLERY
      : PROJECT_GALLERY.filter((p) => p.category === selectedCategory);

  const handlePrevLightbox = useCallback(() => {
    if (!lightboxItem) return;
    const idx = filteredProjects.findIndex((p) => p.id === lightboxItem.id);
    if (idx === -1) return;
    const prevIdx =
      (idx - 1 + filteredProjects.length) % filteredProjects.length;
    setLightboxItem(filteredProjects[prevIdx]);
  }, [filteredProjects, lightboxItem]);

  const handleNextLightbox = useCallback(() => {
    if (!lightboxItem) return;
    const idx = filteredProjects.findIndex((p) => p.id === lightboxItem.id);
    if (idx === -1) return;
    const nextIdx = (idx + 1) % filteredProjects.length;
    setLightboxItem(filteredProjects[nextIdx]);
  }, [filteredProjects, lightboxItem]);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
      if (e.key === "ArrowLeft") handlePrevLightbox();
      if (e.key === "ArrowRight") handleNextLightbox();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem, handlePrevLightbox, handleNextLightbox]);

  return (
    <section
      id="our-work"
      aria-labelledby="gallery-heading"
      className="bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#173F2B]">
              <span className="h-[2px] w-5 bg-[#F28C28]" aria-hidden="true" />
              <span>Our Work</span>
            </div>
            <h2
              id="gallery-heading"
              className="font-heading text-3xl sm:text-4xl font-bold text-[#173F2B]"
            >
              SEE OUR TREE SERVICE PROJECTS
            </h2>
            <p className="text-base sm:text-lg text-[#6B7280] leading-relaxed">
              Take a look at some of our tree removal, tree trimming and cleanup projects.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap gap-2 border-b border-[#E6E1D5] pb-1"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-sm font-semibold transition-colors duration-200 cursor-pointer border-b-2 -mb-[5px] ${
                    active
                      ? "border-[#173F2B] text-[#173F2B]"
                      : "border-transparent text-[#6B7280] hover:text-[#173F2B]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setLightboxItem(project)}
              className="group relative aspect-[4/4.4] w-full overflow-hidden rounded-2xl bg-[#0C2318] text-left shadow-[0_10px_28px_-14px_rgba(16,45,32,0.2)] hover:shadow-[0_20px_44px_-16px_rgba(16,45,32,0.3)] transition-all duration-300 cursor-pointer"
              aria-label={`View larger photo: ${project.title}`}
            >
              <Image
                src={project.image}
                alt={project.alt}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover object-[center_22%] group-hover:scale-105 transition-transform duration-500"
              />
              <div
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C2318]/90 via-[#0C2318]/40 to-transparent p-4 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F28C28]">
                  {project.category}
                </p>
                <p className="font-heading text-sm font-bold text-white leading-snug mt-0.5">
                  {project.title}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => scrollToEstimate({ placement: "project_gallery" })}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F28C28] px-7 py-4 text-sm sm:text-base font-bold text-[#0C2318] shadow-[0_10px_24px_-8px_rgba(242,140,40,0.45)] hover:bg-[#DC7814] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            <span>START YOUR TREE SERVICE PROJECT</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#0C2318] text-white shadow-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#F28C28]">
                  {lightboxItem.category}
                </p>
                <h3 className="font-heading text-base sm:text-lg font-bold text-white">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close photo"
                className="rounded-lg bg-white/10 p-2 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative h-[58vh] sm:h-[65vh] w-full bg-black">
              <Image
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
              <button
                type="button"
                onClick={handlePrevLightbox}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white hover:bg-[#F28C28] hover:text-[#0C2318] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNextLightbox}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white hover:bg-[#F28C28] hover:text-[#0C2318] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="px-5 py-4 bg-[#173F2B] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="text-sm text-[#DFE7E1]">{lightboxItem.description}</p>
              <button
                type="button"
                onClick={() => {
                  setLightboxItem(null);
                  scrollToEstimate({ placement: "gallery_lightbox" });
                }}
                className="shrink-0 rounded-lg bg-[#F28C28] px-4 py-2.5 text-xs font-bold text-[#0C2318] hover:bg-[#DC7814] transition-colors cursor-pointer"
              >
                GET A FREE ESTIMATE
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
