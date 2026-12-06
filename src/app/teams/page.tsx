"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowLeft, Sprout, UserRound, Users } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Button } from "@/components/ui/Button";
import { content } from "@/lib/content";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function TeamPage() {
  const { teamPage, team, home } = content;
  const { hero, detailsHeading } = teamPage;
  const { team: teamHome } = home;
  const placeholderSlots = Array.from({
    length: teamHome.placeholderCount || 3,
  });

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
                <Users className="h-4 w-4 text-accent-lime" />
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

        {/* Detailed Team Member Profiles */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-[family-name:var(--font-manrope)] text-2xl font-extrabold text-foreground">
                {detailsHeading}
              </h2>
              <Button href="/#team" variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Home</span>
              </Button>
            </div>

            {team.members.length > 0 ? (
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-10"
              >
                {team.members.map((member, idx) => {
                  const imageSrc = member.image || team.placeholderImage;
                  return (
                    <motion.article
                      key={`${member.name}-${idx}`}
                      variants={fadeUp}
                      className="overflow-hidden rounded-3xl border border-primary/15 bg-white p-6 md:p-10 shadow-card"
                    >
                      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                        <div className="lg:col-span-5">
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-accent border border-primary/15 shadow-sm">
                            {imageSrc ? (
                              <Image
                                src={imageSrc}
                                alt={member.imageAlt || member.name || ""}
                                fill
                                className="object-cover object-center"
                                sizes="(max-width: 1024px) 100vw, 42vw"
                                priority={idx === 0}
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center text-primary/40">
                                <UserRound className="h-24 w-24" />
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="lg:col-span-7 space-y-4">
                          {member.designation && (
                            <div className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent-red">
                              <Sprout className="h-3.5 w-3.5 text-primary" />
                              <span>{member.designation}</span>
                            </div>
                          )}

                          {member.name && (
                            <h3 className="font-[family-name:var(--font-manrope)] text-2xl sm:text-3xl font-extrabold text-foreground">
                              {member.name}
                            </h3>
                          )}

                          {member.description && (
                            <p className="border-l-4 border-primary pl-5 py-1 text-base leading-relaxed text-muted">
                              {member.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </motion.div>
            ) : (
              <div className="space-y-8">
                <div className="grid gap-8 md:grid-cols-3">
                  {placeholderSlots.map((_, idx) => (
                    <div
                      key={idx}
                      className="rounded-3xl border-2 border-dashed border-primary/25 bg-white p-6 shadow-sm"
                    >
                      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-2xl bg-accent/70 border border-primary/10 text-primary/50">
                        <UserRound className="h-16 w-16 mb-2" strokeWidth={1.5} />
                        <span className="text-xs font-semibold uppercase tracking-wider text-primary/70">
                          {teamHome.placeholderLabels.photo}
                        </span>
                      </div>
                      <div className="mt-5 space-y-2">
                        <h3 className="font-[family-name:var(--font-manrope)] text-lg font-bold text-foreground/80">
                          {teamHome.placeholderLabels.name}
                        </h3>
                        <p className="text-xs font-bold uppercase tracking-wider text-accent-red/80">
                          {teamHome.placeholderLabels.designation}
                        </p>
                        <p className="text-sm leading-relaxed text-muted">
                          {teamHome.placeholderLabels.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {teamHome.emptyStateNotice && (
                  <p className="text-center text-sm font-medium text-muted">
                    {teamHome.emptyStateNotice}
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
