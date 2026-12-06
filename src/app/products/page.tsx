"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Sprout } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Products } from "@/components/sections/Products";
import { Button } from "@/components/ui/Button";
import { content } from "@/lib/content";

export default function ProductsPage() {
  const { hero } = content.productsPage;

  return (
    <>
      <CustomCursor />
      <Navbar />

      <main className="min-h-screen bg-white">
        {/* Page Hero Banner */}
        <section className="relative overflow-hidden bg-primary-dark pt-32 pb-16 md:pt-36 md:pb-20 text-white">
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
                className="mt-4 mx-auto max-w-2xl text-base md:text-lg text-white/80"
              >
                {hero.description}
              </motion.p>
            )}
          </div>
        </section>

        {/* Full Interactive 80-Variety Catalog */}
        <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-8 flex justify-end">
          <Button href="/#products" variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Button>
        </div>
        <Suspense fallback={<div className="py-20 text-center text-muted">Loading catalog...</div>}>
          <Products />
        </Suspense>
      </main>

      <Footer />
    </>
  );
}
