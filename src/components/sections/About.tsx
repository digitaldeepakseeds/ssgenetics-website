"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Building2, CheckCircle2, MapPin, Sprout } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { content } from "@/lib/content";
import { slideFromLeft, slideFromRight } from "@/lib/animations";

export function About() {
  const { about } = content.home;

  return (
    <section id="about" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow={about.eyebrow}
          title={about.title}
          description={about.subtitle}
        />

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Visual Column */}
          <motion.div
            variants={slideFromLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-6 space-y-6"
          >
            {about.image && (
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl shadow-card border border-primary/10">
                <Image
                  src={about.image}
                  alt={about.imageAlt || about.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            )}

            {about.buildingImage && (
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center rounded-2xl border border-primary/15 bg-section-alt p-4 shadow-sm">
                <div className="relative aspect-square sm:col-span-4 overflow-hidden rounded-xl border border-primary/10 bg-white">
                  <Image
                    src={about.buildingImage}
                    alt={about.buildingImageAlt || about.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 200px"
                  />
                </div>
                <div className="sm:col-span-8 space-y-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                    <Building2 className="h-3.5 w-3.5 text-accent-red" />
                    <span>{about.headquartersLabel}</span>
                  </div>
                  <p className="text-sm font-semibold text-foreground leading-relaxed flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{about.headquartersAddress}</span>
                  </p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Right Content Column */}
          <motion.div
            variants={slideFromRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-primary mb-5">
              <Sprout className="h-3.5 w-3.5 text-accent-red" />
              <span>
                {about.promotedByLabel}: {about.promotedByValue}
              </span>
            </div>

            {about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="mt-4 leading-relaxed text-muted border-l-4 border-primary pl-5 py-1 text-base"
              >
                {paragraph}
              </p>
            ))}

            {/* Key Corporate Highlights from Brochure */}
            {about.highlights.length > 0 && (
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {about.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-primary/15 bg-section-alt p-4"
                  >
                    <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      <span>{item.title}</span>
                    </div>
                    {item.description && (
                      <p className="mt-2 text-sm font-semibold text-foreground">
                        {item.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Optional Future-Ready Fields (Rendered only when populated in content.json) */}
            {(about.companyHistory || about.missionStatement || about.visionStatement) && (
              <div className="mt-6 space-y-3 rounded-2xl border border-primary/10 bg-section-alt p-5">
                {about.companyHistory && (
                  <p className="text-sm text-muted leading-relaxed">{about.companyHistory}</p>
                )}
                {about.missionStatement && (
                  <p className="text-sm text-muted leading-relaxed">
                    <strong className="text-foreground">Mission:</strong> {about.missionStatement}
                  </p>
                )}
                {about.visionStatement && (
                  <p className="text-sm text-muted leading-relaxed">
                    <strong className="text-foreground">Vision:</strong> {about.visionStatement}
                  </p>
                )}
              </div>
            )}

            {about.button.label && (
              <div className="mt-8">
                <Button
                  href={about.button.href || "#products"}
                  variant="secondary"
                  size="md"
                >
                  {about.button.label}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
