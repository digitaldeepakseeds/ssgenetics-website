"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, UserRound } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { content } from "@/lib/content";
import { fadeUp, staggerContainer } from "@/lib/animations";

export function Team() {
  const { team: teamSection } = content.home;
  const { members, placeholderImage } = content.team;
  const placeholderSlots = Array.from({
    length: teamSection.placeholderCount || 3,
  });

  const visibleMembers = members.slice(0, 3);

  return (
    <section id="team" className="bg-section-alt py-20 md:py-28 border-t border-primary/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow={teamSection.eyebrow}
          title={teamSection.title}
          description={teamSection.description}
        />

        {visibleMembers.length > 0 ? (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className={
              visibleMembers.length === 1
                ? "mx-auto max-w-md"
                : visibleMembers.length === 2
                ? "mx-auto grid max-w-4xl gap-8 sm:grid-cols-2"
                : "grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            }
          >
            {visibleMembers.map((member, idx) => {
              const imageSrc = member.image || placeholderImage;
              return (
                <motion.article
                  key={`${member.name}-${idx}`}
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  className="group overflow-hidden rounded-2xl border border-primary/15 bg-white shadow-card transition hover:border-primary/40 hover:shadow-card-hover"
                  data-cursor-hover
                >
                  <Link href={`/teams?member=${encodeURIComponent(member.name || String(idx))}`} className="block h-full">
                    <div className="relative aspect-[16/10] overflow-hidden bg-accent">
                      {imageSrc ? (
                        <Image
                          src={imageSrc}
                          alt={member.imageAlt || member.name || ""}
                          fill
                          className="object-cover object-center transition duration-500 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, 448px"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-primary/40">
                          <UserRound className="h-20 w-20" />
                        </div>
                      )}
                      {teamSection.cardActionLabel && (
                        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100 flex items-end justify-center pb-5">
                          <span className="rounded-full bg-white/95 px-4 py-1.5 text-xs font-bold text-primary-dark shadow">
                            {teamSection.cardActionLabel}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-6 text-center">
                      {member.name && (
                        <h3 className="font-[family-name:var(--font-manrope)] text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                          {member.name}
                        </h3>
                      )}
                      {member.designation && (
                        <p className="mt-1 text-sm font-semibold text-accent-red">
                          {member.designation}
                        </p>
                      )}
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </motion.div>
        ) : (
          <div className="space-y-8">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            >
              {placeholderSlots.map((_, idx) => (
                <motion.article
                  key={idx}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  className="group overflow-hidden rounded-2xl border-2 border-dashed border-primary/25 bg-white/85 transition hover:border-primary/50 hover:shadow-card"
                  data-cursor-hover
                >
                  <Link href="/teams" className="block p-6 h-full">
                    <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center rounded-xl bg-accent/70 border border-primary/10 text-primary/50 transition group-hover:bg-accent">
                      <UserRound className="h-14 w-14 mb-2" strokeWidth={1.5} />
                      <span className="text-xs font-semibold uppercase tracking-wider text-primary/70">
                        {teamSection.placeholderLabels.photo}
                      </span>
                    </div>
                    <div className="mt-5 space-y-2">
                      <p className="font-[family-name:var(--font-manrope)] text-lg font-bold text-foreground/80 group-hover:text-primary transition-colors">
                        {teamSection.placeholderLabels.name}
                      </p>
                      <p className="text-xs font-bold uppercase tracking-wider text-accent-red/80">
                        {teamSection.placeholderLabels.designation}
                      </p>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </motion.div>

            {teamSection.emptyStateNotice && (
              <p className="text-center text-sm font-medium text-muted">
                {teamSection.emptyStateNotice}
              </p>
            )}
          </div>
        )}

        {teamSection.showMoreButton?.label && (
          <div className="mt-10 flex justify-center">
            <Button
              href={teamSection.showMoreButton.href || "/teams"}
              variant="secondary"
              size="md"
            >
              <span>{teamSection.showMoreButton.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
