/* ============================================================================
   PREVIOUS VERSION (4-column grid) — Uncomment to restore if preferred:
   ============================================================================
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Images } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { content } from "@/lib/content";
import { fadeUp, staggerContainer } from "@/lib/animations";

export function GalleryOverview() {
  const { gallery: gallerySection } = content.home;
  const { items } = content.gallery;
  const previewItems = items.slice(0, gallerySection.previewCount || 4);

  return (
    <section id="gallery" className="bg-section-alt py-20 md:py-28 border-t border-primary/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow={gallerySection.eyebrow}
          title={gallerySection.title}
          description={gallerySection.description}
        />

        {previewItems.length > 0 && (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {previewItems.map((item, idx) => (
              <motion.article
                key={item.id}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="group overflow-hidden rounded-2xl border border-primary/15 bg-white shadow-card transition hover:border-primary/40 hover:shadow-card-hover"
                data-cursor-hover
              >
                <Link href="/gallery" className="block h-full">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-accent">
                    <Image
                      src={item.image}
                      alt={item.alt || "SS Genetics Gallery"}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    {idx === 3 && (
                      <div className="absolute inset-0 bg-primary-dark/45 backdrop-blur-[1px] flex items-center justify-center transition duration-300 group-hover:bg-primary-dark/55">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary-dark shadow-md">
                          <span>View More</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    )}
                  </div>
                </Link>
              </motion.article>
            ))}
          </motion.div>
        )}

        {gallerySection.viewAllButton?.label && (
          <div className="mt-10 flex justify-center">
            <Button
              href={gallerySection.viewAllButton.href || "/gallery"}
              variant="secondary"
              size="lg"
            >
              <Images className="h-4 w-4" />
              <span>{gallerySection.viewAllButton.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
============================================================================ */

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Images } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { content } from "@/lib/content";
import { fadeUp } from "@/lib/animations";

export function GalleryOverview() {
  const { gallery: gallerySection } = content.home;
  const { items } = content.gallery;

  // Use up to 7 photos for desktop fan (3 left, 1 center, 3 right);
  // on mobile only the inner 3 (1 left, 1 center, 1 right) are displayed.
  const fanItems = items.slice(0, 7);
  const centerItem = fanItems[0];
  const leftInner = fanItems[1];
  const rightInner = fanItems[2];
  const leftMid = fanItems[3];
  const rightMid = fanItems[4];
  const leftOuter = fanItems[5];
  const rightOuter = fanItems[6];

  return (
    <section
      id="gallery"
      className="bg-section-alt py-20 md:py-28 border-t border-primary/10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow={gallerySection.eyebrow}
          title={gallerySection.title}
          description={gallerySection.description}
        />

        {centerItem && (
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="mx-auto max-w-5xl"
          >
            <Link
              href="/gallery"
              aria-label="Open full photo gallery"
              className="group relative mx-auto flex h-[270px] sm:h-[340px] md:h-[400px] lg:h-[440px] w-full items-center justify-center"
              data-cursor-hover
            >
              {/* Far Left (Desktop only) */}
              {leftOuter && (
                <div className="hidden lg:block absolute left-1/2 -translate-x-[170%] w-[270px] aspect-[4/3] -rotate-12 scale-[0.76] z-10 rounded-2xl bg-white p-2 shadow-xl border border-primary/15 transition-all duration-500 group-hover:-translate-x-[178%] group-hover:-rotate-[14deg]">
                  <div className="relative h-full w-full overflow-hidden rounded-xl bg-accent">
                    <Image
                      src={leftOuter.image}
                      alt={leftOuter.alt || "SS Genetics Gallery"}
                      fill
                      className="object-cover"
                      sizes="270px"
                    />
                  </div>
                </div>
              )}

              {/* Mid Left (Tablet & Desktop) */}
              {leftMid && (
                <div className="hidden md:block absolute left-1/2 -translate-x-[132%] w-[260px] lg:w-[320px] aspect-[4/3] -rotate-8 scale-[0.84] z-20 rounded-2xl bg-white p-2 shadow-xl border border-primary/15 transition-all duration-500 group-hover:-translate-x-[138%] group-hover:-rotate-10">
                  <div className="relative h-full w-full overflow-hidden rounded-xl bg-accent">
                    <Image
                      src={leftMid.image}
                      alt={leftMid.alt || "SS Genetics Gallery"}
                      fill
                      className="object-cover"
                      sizes="320px"
                    />
                  </div>
                </div>
              )}

              {/* Inner Left (Mobile + Desktop) */}
              {leftInner && (
                <div className="absolute left-1/2 -translate-x-[74%] sm:-translate-x-[86%] md:-translate-x-[94%] w-[210px] sm:w-[270px] md:w-[320px] lg:w-[370px] aspect-[4/3] -rotate-6 sm:-rotate-5 scale-[0.9] sm:scale-[0.92] z-30 rounded-2xl bg-white p-1.5 sm:p-2.5 shadow-xl border border-primary/15 transition-all duration-500 group-hover:-translate-x-[78%] sm:group-hover:-translate-x-[98%] group-hover:-rotate-7">
                  <div className="relative h-full w-full overflow-hidden rounded-xl bg-accent">
                    <Image
                      src={leftInner.image}
                      alt={leftInner.alt || "SS Genetics Gallery"}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 210px, 370px"
                    />
                  </div>
                </div>
              )}

              {/* Center Focal Photo */}
              <div className="relative z-40 w-[235px] sm:w-[320px] md:w-[390px] lg:w-[460px] aspect-[4/3] rounded-2xl bg-white p-2 sm:p-3 shadow-2xl border border-primary/20 transition-all duration-500 group-hover:scale-[1.03]">
                <div className="relative h-full w-full overflow-hidden rounded-xl bg-accent">
                  <Image
                    src={centerItem.image}
                    alt={centerItem.alt || "SS Genetics Gallery"}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 235px, 460px"
                  />
                </div>
              </div>

              {/* Inner Right (Mobile + Desktop) */}
              {rightInner && (
                <div className="absolute left-1/2 -translate-x-[26%] sm:-translate-x-[14%] md:-translate-x-[6%] w-[210px] sm:w-[270px] md:w-[320px] lg:w-[370px] aspect-[4/3] rotate-6 sm:rotate-5 scale-[0.9] sm:scale-[0.92] z-30 rounded-2xl bg-white p-1.5 sm:p-2.5 shadow-xl border border-primary/15 transition-all duration-500 group-hover:-translate-x-[22%] sm:group-hover:-translate-x-[2%] group-hover:rotate-7">
                  <div className="relative h-full w-full overflow-hidden rounded-xl bg-accent">
                    <Image
                      src={rightInner.image}
                      alt={rightInner.alt || "SS Genetics Gallery"}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 210px, 370px"
                    />
                  </div>
                </div>
              )}

              {/* Mid Right (Tablet & Desktop) */}
              {rightMid && (
                <div className="hidden md:block absolute left-1/2 translate-x-[32%] w-[260px] lg:w-[320px] aspect-[4/3] rotate-8 scale-[0.84] z-20 rounded-2xl bg-white p-2 shadow-xl border border-primary/15 transition-all duration-500 group-hover:translate-x-[38%] group-hover:rotate-10">
                  <div className="relative h-full w-full overflow-hidden rounded-xl bg-accent">
                    <Image
                      src={rightMid.image}
                      alt={rightMid.alt || "SS Genetics Gallery"}
                      fill
                      className="object-cover"
                      sizes="320px"
                    />
                  </div>
                </div>
              )}

              {/* Far Right (Desktop only) */}
              {rightOuter && (
                <div className="hidden lg:block absolute left-1/2 translate-x-[70%] w-[270px] aspect-[4/3] rotate-12 scale-[0.76] z-10 rounded-2xl bg-white p-2 shadow-xl border border-primary/15 transition-all duration-500 group-hover:translate-x-[78%] group-hover:rotate-[14deg]">
                  <div className="relative h-full w-full overflow-hidden rounded-xl bg-accent">
                    <Image
                      src={rightOuter.image}
                      alt={rightOuter.alt || "SS Genetics Gallery"}
                      fill
                      className="object-cover"
                      sizes="270px"
                    />
                  </div>
                </div>
              )}
            </Link>
          </motion.div>
        )}

        {gallerySection.viewAllButton?.label && (
          <div className="mt-8 flex justify-center">
            <Button
              href={gallerySection.viewAllButton.href || "/gallery"}
              variant="secondary"
              size="lg"
            >
              <Images className="h-4 w-4" />
              <span>{gallerySection.viewAllButton.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
