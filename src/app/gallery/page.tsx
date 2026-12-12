"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ChevronLeft, ChevronRight, Images, Maximize2, X } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Button } from "@/components/ui/Button";
import { content } from "@/lib/content";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function GalleryPage() {
  const { galleryPage, gallery } = content;
  const { hero, emptyStateMessage } = galleryPage;
  const { items } = gallery;

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      if (e.key === "ArrowLeft") setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
    };

    if (activeIndex !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <>
      <CustomCursor />
      <Navbar />

      <main className="min-h-screen bg-section-alt">
        {/* Page Hero Banner */}
        <section className="relative overflow-hidden bg-primary-dark pt-32 pb-20 md:pt-36 md:pb-24 text-white">
          <div className="pattern-dots absolute inset-0 opacity-20" />
          <div className="relative z-10 mx-auto max-w-7xl px-6 text-center lg:px-8">
            {hero.badge && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 backdrop-blur-md"
              >
                <Images className="h-4 w-4 text-accent-lime" />
                <span className="text-xs font-bold uppercase tracking-widest text-accent-lime">
                  {hero.badge}
                </span>
              </motion.div>
            )}

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-tight sm:text-5xl"
            >
              {hero.title}
            </motion.h1>

            {hero.description && (
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-4 mx-auto max-w-2xl text-base md:text-lg text-white/80"
              >
                {hero.description}
              </motion.p>
            )}
          </div>
        </section>

        {/* Full Photo Gallery Grid */}
        <section className="py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm font-semibold text-muted">
                Showing <span className="font-bold text-primary-dark">{items.length}</span> photos
              </p>
              <Button href="/#gallery" variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Home</span>
              </Button>
            </div>

            {items.length > 0 ? (
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {items.map((item, idx) => (
                  <motion.article
                    key={item.id || idx}
                    variants={fadeUp}
                    whileHover={{ y: -5 }}
                    onClick={() => setActiveIndex(idx)}
                    className="group cursor-pointer overflow-hidden rounded-2xl border border-primary/15 bg-white shadow-card transition hover:border-primary/40 hover:shadow-card-hover"
                    data-cursor-hover
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-accent">
                      <Image
                        src={item.image}
                        alt={item.alt || item.caption || `Gallery photo ${idx + 1}`}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-primary-dark/30 opacity-0 transition group-hover:opacity-100 flex items-center justify-center">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-primary-dark shadow">
                          <Maximize2 className="h-3.5 w-3.5" />
                          <span>View Photo</span>
                        </span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            ) : (
              <div className="rounded-2xl border border-dashed border-primary/25 bg-white py-16 text-center">
                <p className="text-base font-semibold text-muted">{emptyStateMessage}</p>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photo"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-primary transition"
              >
                <X className="h-5 w-5" />
              </button>

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex - 1 + items.length) % items.length)}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-primary transition"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white hover:bg-primary transition"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              <div className="relative aspect-[16/10] w-full bg-black">
                <Image
                  src={activeItem.image}
                  alt={activeItem.alt || "Gallery photo"}
                  fill
                  className="object-contain"
                  sizes="90vw"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
