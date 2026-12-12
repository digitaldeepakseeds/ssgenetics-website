/* ============================================================================
   ORIGINAL NAVBAR CODE - PRESERVED FOR EASY RESTORATION
   ============================================================================
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { content, resolveNavHref } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";
  const { site, navigation, navbar } = content;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-primary/15 bg-white/90 backdrop-blur-md py-2.5 shadow-md"
            : "border-b border-primary/10 bg-[#eef8f0]/95 backdrop-blur-sm py-3.5 shadow-sm"
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
          <Link
            href={resolveNavHref(navbar.logoHref || "#home", isHome)}
            className="group flex items-center gap-3"
            data-cursor-hover
          >
            {site.logo && (
              <div className="relative flex h-12 w-16 overflow-hidden items-center justify-center rounded-xl bg-white p-1 shadow-sm border border-primary/10 transition group-hover:border-primary/30">
                <Image
                  src={site.logo}
                  alt={site.logoAlt || site.name || ""}
                  fill
                  className="object-contain p-0.5"
                  sizes="64px"
                  priority
                />
              </div>
            )}
            {(site.brandName || site.name) && (
              <div className="hidden sm:block">
                <p className="font-[family-name:var(--font-poppins)] text-sm font-extrabold leading-tight text-primary-dark">
                  {site.brandName || site.shortName}
                </p>
                <p className="text-[11px] font-semibold tracking-wide text-muted">
                  {site.name}
                </p>
              </div>
            )}
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {navigation.map((link) => (
              <li key={`${link.href}-${link.label}`}>
                <Link
                  href={resolveNavHref(link.href, isHome)}
                  className="relative py-1.5 text-sm font-bold text-primary-dark transition-colors hover:text-primary group"
                  data-cursor-hover
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-accent-red scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            {navbar.ctaButton.label && (
              <Button
                href={resolveNavHref(navbar.ctaButton.href, isHome)}
                variant="secondary"
                size="sm"
              >
                {navbar.ctaButton.label}
              </Button>
            )}
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary-dark lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            data-cursor-hover
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-2xl lg:hidden"
          >
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="flex h-full flex-col justify-center px-8 pt-20"
            >
              <ul className="space-y-6">
                {navigation.map((link, i) => (
                  <motion.li
                    key={`${link.href}-${link.label}`}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <Link
                      href={resolveNavHref(link.href, isHome)}
                      onClick={() => setMobileOpen(false)}
                      className="font-[family-name:var(--font-manrope)] text-3xl font-semibold text-primary-dark hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              {navbar.mobileCtaButton.label && (
                <div className="mt-10">
                  <Button
                    href={resolveNavHref(navbar.mobileCtaButton.href, isHome)}
                    variant="secondary"
                    size="lg"
                    className="w-full"
                    onClick={() => setMobileOpen(false)}
                  >
                    {navbar.mobileCtaButton.label}
                  </Button>
                </div>
              )}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
============================================================================ */

// NEW NAVBAR DESIGN - TRANSPARENT OVER HERO VIDEO, SOLID MINT-GREEN ON SCROLL
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { content, resolveNavHref } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";
  const isTransparent = isHome && !scrolled;
  const { site, navigation, navbar } = content;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-500",
          isTransparent
            ? "border-b border-white/15 bg-[#002813]/40 backdrop-blur-md py-3.5"
            : scrolled
            ? "border-b border-primary/15 bg-[#eef8f0]/95 backdrop-blur-md py-2.5 shadow-md"
            : "border-b border-primary/10 bg-[#eef8f0]/95 backdrop-blur-sm py-3.5 shadow-sm"
        )}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
          <Link
            href={resolveNavHref(navbar.logoHref || "#home", isHome)}
            className="group flex items-center gap-3"
            data-cursor-hover
          >
            {site.logo && (
              <div className="relative flex h-12 w-16 overflow-hidden items-center justify-center rounded-xl bg-white p-1 shadow-sm border border-primary/10 transition group-hover:border-primary/30">
                <Image
                  src={site.logo}
                  alt={site.logoAlt || site.name || ""}
                  fill
                  className="object-contain p-0.5"
                  sizes="64px"
                  priority
                />
              </div>
            )}
            {(site.brandName || site.name) && (
              <div className="hidden sm:block">
                <p
                  className={cn(
                    "font-[family-name:var(--font-poppins)] text-sm font-extrabold leading-tight transition-colors duration-300",
                    isTransparent ? "text-white" : "text-primary-dark"
                  )}
                >
                  {site.brandName || site.shortName}
                </p>
                <p
                  className={cn(
                    "text-[11px] font-semibold tracking-wide transition-colors duration-300",
                    isTransparent ? "text-emerald-100/90" : "text-muted"
                  )}
                >
                  {site.name}
                </p>
              </div>
            )}
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {navigation.map((link) => (
              <li key={`${link.href}-${link.label}`}>
                <Link
                  href={resolveNavHref(link.href, isHome)}
                  className={cn(
                    "relative py-1.5 text-sm font-bold transition-colors duration-300 group",
                    isTransparent
                      ? "text-white/95 hover:text-accent-lime"
                      : "text-primary-dark hover:text-primary"
                  )}
                  data-cursor-hover
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-accent-red scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            {navbar.ctaButton.label && (
              <Button
                href={resolveNavHref(navbar.ctaButton.href, isHome)}
                variant={isTransparent ? "primary" : "secondary"}
                size="sm"
              >
                {navbar.ctaButton.label}
              </Button>
            )}
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-lg transition-colors lg:hidden",
              isTransparent
                ? "bg-white/15 text-white hover:bg-white/25"
                : "bg-primary/10 text-primary-dark"
            )}
            onClick={() => setMobileOpen(!mobileOpen)}
            data-cursor-hover
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-2xl lg:hidden"
          >
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="flex h-full flex-col justify-center px-8 pt-20"
            >
              <ul className="space-y-6">
                {navigation.map((link, i) => (
                  <motion.li
                    key={`${link.href}-${link.label}`}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <Link
                      href={resolveNavHref(link.href, isHome)}
                      onClick={() => setMobileOpen(false)}
                      className="font-[family-name:var(--font-manrope)] text-3xl font-semibold text-primary-dark hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              {navbar.mobileCtaButton.label && (
                <div className="mt-10">
                  <Button
                    href={resolveNavHref(navbar.mobileCtaButton.href, isHome)}
                    variant="secondary"
                    size="lg"
                    className="w-full"
                    onClick={() => setMobileOpen(false)}
                  >
                    {navbar.mobileCtaButton.label}
                  </Button>
                </div>
              )}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
