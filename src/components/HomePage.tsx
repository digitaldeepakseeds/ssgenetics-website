"use client";

import { motion } from "framer-motion";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Team } from "@/components/sections/Team";
import { ProductsOverview } from "@/components/sections/ProductsOverview";
import { GalleryOverview } from "@/components/sections/GalleryOverview";
import { Contact } from "@/components/sections/Contact";

export function HomePage() {
  return (
    <>
      <CustomCursor />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45 }}
      >
        <Navbar />
        <main>
          <Hero />
          <About />
          <Team />
          <ProductsOverview />
          <GalleryOverview />
          <Contact />
        </main>
        <Footer />
      </motion.div>
    </>
  );
}
