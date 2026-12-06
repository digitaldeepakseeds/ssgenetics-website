"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Building2, CheckCircle2, MapPin, Sprout } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Button } from "@/components/ui/Button";
import { content } from "@/lib/content";
import { fadeUp, slideFromLeft, slideFromRight, staggerContainer } from "@/lib/animations";

export default function AboutPage() {
  const { aboutPage, home } = content;
  const { about } = home;
  const { hero, detailsHeading, emptyFieldLabel } = aboutPage;

  const profileSlots = [
    { label: "Company History", value: about.companyHistory },
    { label: "Established Year", value: about.establishedYear },
    { label: "Mission Statement", value: about.missionStatement },
    { label: "Vision Statement", value: about.visionStatement },
    { label: "Founder & Management Details", value: about.founderDetails },
    {
      label: "Certifications",
      value: about.certifications.length > 0 ? about.certifications.join(", ") : "",
    },
    {
      label: "Achievements",
      value: about.achievements.length > 0 ? about.achievements.join(", ") : "",
    },
  ];

  return (
    <>
      <CustomCursor />
      <Navbar />

      <main className="min-h-screen bg-white">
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
                <Sprout className="h-4 w-4 text-accent-lime" />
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
                className="mt-4 mx-auto max-w-2xl text-base md:text-lg text-white/80 italic"
              >
                {hero.description}
              </motion.p>
            )}
          </div>
        </section>

        {/* Main About Content */}
        <section className="py-16 md:py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-8 flex justify-end">
              <Button href="/#about" variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Home</span>
              </Button>
            </div>
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <motion.div
                variants={slideFromLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="lg:col-span-6 space-y-6"
              >
                {about.image && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl shadow-card border border-primary/15">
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

              <motion.div
                variants={slideFromRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="lg:col-span-6"
              >
                <h2 className="font-[family-name:var(--font-manrope)] text-2xl sm:text-3xl font-extrabold text-foreground">
                  {about.title}
                </h2>
                <p className="mt-2 text-base font-semibold text-primary">
                  {about.subtitle}
                </p>

                {about.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="mt-4 leading-relaxed text-muted border-l-4 border-primary pl-5 py-1 text-base"
                  >
                    {paragraph}
                  </p>
                ))}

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

                <div className="mt-8 flex flex-wrap gap-4">
                  <Button href="/products" variant="secondary" size="md">
                    <span>Explore Product Catalog</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button href="/#contact" variant="outline" size="md">
                    <span>Contact Us</span>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        
      </main>

      <Footer />
    </>
  );
}
