"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sprout } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { content, type ProductItem } from "@/lib/content";
import { fadeUp, staggerContainer } from "@/lib/animations";

export function ProductsOverview() {
  const { products: productsSection } = content.home;
  const { categories, hybridVegetables, opVegetables, fieldCrops } = content.products;

  const categoryMap: Record<string, ProductItem[]> = {
    hybridVegetables,
    opVegetables,
    fieldCrops,
  };

  // Sample 3 preview varieties (one from each category) for a visual taste on Home
  const featuredVarieties: ProductItem[] = [
    hybridVegetables[0],
    opVegetables[0],
    fieldCrops[0],
  ].filter(Boolean);

  return (
    <section id="products" className="bg-white py-20 md:py-28 border-t border-primary/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow={productsSection.eyebrow}
          title={productsSection.title}
          description={productsSection.overviewDescription || productsSection.description}
        />

        {/* 3 Category Overview Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-6 md:grid-cols-3"
        >
          {categories.map((cat) => {
            const items = categoryMap[cat.id] || [];
            const previewImage = items[0]?.image;
            const uniqueCrops = Array.from(new Set(items.map((i) => i.crop))).slice(0, 6);

            return (
              <motion.article
                key={cat.id}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-primary/15 bg-section-alt shadow-card transition-all hover:border-primary/40 hover:bg-white hover:shadow-card-hover"
                data-cursor-hover
              >
                <Link href={`/products?category=${cat.id}`} className="flex flex-col h-full justify-between">
                  <div>
                    {previewImage && (
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-accent">
                        <Image
                          src={previewImage}
                          alt={cat.label}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                          <span className="rounded-full bg-accent-red px-3 py-1 text-xs font-bold shadow">
                            {items.length} Varieties
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="p-6">
                      <div className="flex items-center gap-2 text-primary mb-2">
                        <Sprout className="h-4 w-4 text-accent-red" />
                        <span className="text-xs font-bold uppercase tracking-wider">
                          Seed Category
                        </span>
                      </div>
                      <h3 className="font-[family-name:var(--font-manrope)] text-xl font-extrabold text-foreground group-hover:text-primary transition-colors">
                        {cat.label}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {cat.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {uniqueCrops.map((crop) => (
                          <span
                            key={crop}
                            className="rounded-md bg-white border border-primary/15 px-2 py-0.5 text-[11px] font-semibold text-primary-dark"
                          >
                            {crop}
                          </span>
                        ))}
                        {items.length > uniqueCrops.length && (
                          <span className="rounded-md bg-accent px-2 py-0.5 text-[11px] font-bold text-primary">
                            + more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex items-center gap-1.5 text-sm font-bold text-primary group-hover:text-accent-red transition-colors">
                    <span>{productsSection.overviewCategoryButtonLabel || "Browse Category"}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Featured Varieties Preview Strip */}
        {featuredVarieties.length > 0 && (
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {featuredVarieties.map((item) => (
              <Link
                key={item.id}
                href={`/products?category=${
                  item.category === "Hybrid Vegetables"
                    ? "hybridVegetables"
                    : item.category === "OP Vegetables"
                    ? "opVegetables"
                    : "fieldCrops"
                }`}
                className="flex items-center gap-3.5 rounded-2xl border border-primary/15 bg-section-alt/70 p-3.5 transition hover:border-primary/40 hover:bg-white hover:shadow-sm"
              >
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-accent">
                  <Image
                    src={item.image}
                    alt={item.imageAlt || item.variety}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                    {item.crop}
                  </p>
                  <p className="truncate font-[family-name:var(--font-manrope)] text-sm font-extrabold text-foreground">
                    {item.variety}
                  </p>
                  <p className="truncate text-xs text-muted">{item.category}</p>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Primary CTA to Dedicated Full Product Catalog Page */}
        {productsSection.overviewButton?.label && (
          <div className="mt-10 flex justify-center">
            <Button
              href={productsSection.overviewButton.href || "/products"}
              variant="secondary"
              size="lg"
            >
              <span>{productsSection.overviewButton.label}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
