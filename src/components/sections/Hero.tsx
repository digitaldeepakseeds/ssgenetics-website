/* ============================================================================
   ORIGINAL HOMEPAGE CODE - PRESERVED FOR EASY RESTORATION
   ============================================================================
"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Globe, Mail, Phone, Sprout } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { content } from "@/lib/content";

export function Hero() {
  const { site, contact, home } = content;
  const { hero } = home;
  const taglineText = hero.tagline || site.tagline;

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden gradient-hero"
    >
      <div className="pattern-dots absolute inset-0 opacity-60" />

      {/* Quick Contact Info Bar * /}
      {(contact.email || contact.phone || contact.website) && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="absolute top-22 lg:top-24 left-0 right-0 z-20"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs md:text-sm font-semibold text-primary-dark/85">
              {contact.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="inline-flex items-center gap-2 hover:text-primary transition-colors"
                  data-cursor-hover
                >
                  <Phone className="h-3.5 w-3.5 text-accent-red" />
                  <span>{contact.phone}</span>
                </a>
              )}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 hover:text-primary transition-colors"
                  data-cursor-hover
                >
                  <Mail className="h-3.5 w-3.5 text-primary" />
                  <span>{contact.email}</span>
                </a>
              )}
              {contact.website && (
                <a
                  href={contact.websiteUrl || `https://${contact.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-primary transition-colors"
                  data-cursor-hover
                >
                  <Globe className="h-3.5 w-3.5 text-primary" />
                  <span>{contact.website}</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Ambient Agricultural Glows * /}
      <motion.div
        className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
        animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-accent-lime/20 blur-3xl"
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-12 px-6 pb-20 pt-36 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:pb-24 lg:pt-36">
        <div className="lg:col-span-6">
          {hero.badge && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent-red/25 bg-white/90 px-4 py-1.5 shadow-sm"
            >
              <Sprout className="h-4 w-4 text-accent-red" />
              <span className="text-xs font-bold uppercase tracking-wider text-accent-red">
                {hero.badge}
              </span>
            </motion.div>
          )}

          {hero.brandLabel && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="font-[family-name:var(--font-poppins)] text-sm font-bold uppercase tracking-[0.2em] text-primary mb-2"
            >
              {hero.brandLabel}
            </motion.p>
          )}

          {hero.title && (
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-[family-name:var(--font-manrope)] text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
            >
              <span className="text-gradient">{hero.title}</span>
            </motion.h1>
          )}

          {taglineText && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-4 font-[family-name:var(--font-poppins)] text-lg md:text-xl font-semibold italic text-primary-dark"
            >
              {taglineText}
            </motion.p>
          )}

          {hero.description && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg"
            >
              {hero.description}
            </motion.p>
          )}

          {(hero.primaryButton.label || hero.secondaryButton.label) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              {hero.primaryButton.label && (
                <Button
                  href={hero.primaryButton.href || "#products"}
                  variant="secondary"
                  size="lg"
                >
                  {hero.primaryButton.label}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
              {hero.secondaryButton.label && (
                <Button
                  href={hero.secondaryButton.href || "#contact"}
                  variant="outline"
                  size="lg"
                >
                  {hero.secondaryButton.label}
                </Button>
              )}
            </motion.div>
          )}

          {/* Category Quick Stats * /}
          {hero.highlightCard.badges.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="mt-10 grid grid-cols-3 gap-3 sm:gap-4"
            >
              {hero.highlightCard.badges.map((item, idx) => (
                <a
                  key={idx}
                  href="#products"
                  className="rounded-2xl border border-primary/15 bg-white/85 p-3.5 sm:p-4 shadow-sm backdrop-blur-sm transition hover:border-primary/40 hover:shadow-md"
                >
                  <p className="text-sm sm:text-base font-extrabold text-primary-dark">
                    {item.count}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-muted">
                    {item.label}
                  </p>
                </a>
              ))}
            </motion.div>
          )}
        </div>

        {/* Right Visual Showcase * /}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="relative lg:col-span-6"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border-4 border-white shadow-premium bg-primary/5">
            {hero.images.main && (
              <Image
                src={hero.images.main}
                alt={hero.images.mainAlt || site.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 via-transparent to-transparent" />

            {/* Floating Brand Logo Card * /}
            {hero.images.floatingLogo && (
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-center gap-4 rounded-2xl bg-white/95 p-3.5 sm:p-4 shadow-xl backdrop-blur-md border border-primary/15">
                <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-white p-1 border border-primary/10">
                  <Image
                    src={hero.images.floatingLogo}
                    alt={hero.images.floatingLogoAlt || site.name}
                    fill
                    className="object-contain p-0.5"
                    sizes="80px"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-[family-name:var(--font-poppins)] text-sm sm:text-base font-extrabold text-primary-dark">
                    {site.brandName || site.name}
                  </p>
                  <p className="truncate text-xs font-medium text-muted">
                    {site.tagline}
                  </p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator * /}
      {hero.scrollTarget && (
        <a
          href={hero.scrollTarget}
          aria-label="Scroll to About Us"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-primary shadow-md backdrop-blur-sm transition hover:bg-primary hover:text-white animate-bounce"
        >
          <ChevronDown className="h-5 w-5" />
        </a>
      )}
    </section>
  );
}
============================================================================ */

// NEW HOMEPAGE DESIGN - VIDEO BACKGROUND VERSION
"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Globe, Mail, Phone, Sprout } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { content } from "@/lib/content";

export function Hero() {
  const { site, contact, home } = content;
  const { hero } = home;
  const taglineText = hero.tagline || site.tagline;

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-primary-dark"
    >
      {/* Full-Bleed Background Video (hidden when prefers-reduced-motion is enabled) */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={hero.images.main || "/images/hero-agriculture.jpg"}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center motion-reduce:hidden"
      >
        <source src="/images/background.mp4" type="video/mp4" />
      </video>

      {/* Static Fallback Image for Reduced Motion / No-Video */}
      {hero.images.main && (
        <div className="absolute inset-0 hidden motion-reduce:block">
          <Image
            src={hero.images.main}
            alt={hero.images.mainAlt || site.name}
            fill
            className="object-cover object-center"
            sizes="100vw"
            priority
          />
        </div>
      )}

      {/* Quick Contact Info Bar */}
      {(contact.email || contact.phone || contact.website) && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="absolute top-22 lg:top-24 left-0 right-0 z-20"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs md:text-sm font-semibold text-white/90">
              {contact.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="inline-flex items-center gap-2 hover:text-accent-lime transition-colors"
                  data-cursor-hover
                >
                  <Phone className="h-3.5 w-3.5 text-accent-lime" />
                  <span>{contact.phone}</span>
                </a>
              )}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 hover:text-accent-lime transition-colors"
                  data-cursor-hover
                >
                  <Mail className="h-3.5 w-3.5 text-accent-lime" />
                  <span>{contact.email}</span>
                </a>
              )}
              {contact.website && (
                <a
                  href={contact.websiteUrl || `https://${contact.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-accent-lime transition-colors"
                  data-cursor-hover
                >
                  <Globe className="h-3.5 w-3.5 text-accent-lime" />
                  <span>{contact.website}</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Left-Aligned Content Container (Preserved Hierarchy & Spacing) */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-36 lg:px-8 lg:pb-24 lg:pt-36">
        <div className="max-w-2xl">
          {hero.badge && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-1.5 backdrop-blur-md"
            >
              <Sprout className="h-4 w-4 text-accent-lime" />
              <span className="text-xs font-bold uppercase tracking-wider text-white">
                {hero.badge}
              </span>
            </motion.div>
          )}

          {hero.brandLabel && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="font-[family-name:var(--font-poppins)] text-sm font-bold uppercase tracking-[0.2em] text-accent-lime mb-2"
            >
              {hero.brandLabel}
            </motion.p>
          )}

          {hero.title && (
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-[family-name:var(--font-manrope)] text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              {hero.title}
            </motion.h1>
          )}

          {taglineText && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-4 font-[family-name:var(--font-poppins)] text-lg md:text-xl font-semibold italic text-emerald-100"
            >
              {taglineText}
            </motion.p>
          )}

          {hero.description && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-4 max-w-xl text-base leading-relaxed text-white/85 md:text-lg"
            >
              {hero.description}
            </motion.p>
          )}

          {(hero.primaryButton.label || hero.secondaryButton.label) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              {hero.primaryButton.label && (
                <Button
                  href={hero.primaryButton.href || "/products"}
                  variant="primary"
                  size="lg"
                >
                  {hero.primaryButton.label}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
              {hero.secondaryButton.label && (
                <Button
                  href={hero.secondaryButton.href || "#contact"}
                  variant="outline"
                  size="lg"
                  className="border-white/70 text-white hover:bg-white/15"
                >
                  {hero.secondaryButton.label}
                </Button>
              )}
            </motion.div>
          )}

          {/* Category Quick Stats */}
          {hero.highlightCard.badges.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="mt-10 grid grid-cols-3 gap-3 sm:gap-4"
            >
              {hero.highlightCard.badges.map((item, idx) => (
                <Link
                  key={idx}
                  href="#products"
                  className="rounded-2xl border border-white/25 bg-white/15 p-3.5 sm:p-4 shadow-sm backdrop-blur-md transition hover:border-accent-lime/70 hover:bg-white/25"
                >
                  <p className="text-sm sm:text-base font-extrabold text-white">
                    {item.count}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-emerald-100">
                    {item.label}
                  </p>
                </Link>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Bottom-Right Explore More Button */}
      {hero.scrollTarget && (
        <a
          href={hero.scrollTarget}
          className="absolute bottom-5 right-5 sm:bottom-8 sm:right-8 lg:bottom-10 lg:right-12 z-30 -translate-y-20 inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-primary-dark hover:-translate-y-[82px]"
          data-cursor-hover
        >
          <ArrowDown className="h-4 w-4 shrink-0" />
          <span>Explore More</span>
        </a>
      )}
    </section>
  );
}
