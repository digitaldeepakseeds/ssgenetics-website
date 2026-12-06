"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Search, Sprout, X, Maximize2, Tag, Layers } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content, type ProductItem } from "@/lib/content";
import { cn } from "@/lib/utils";

type CategoryFilter = "all" | "hybridVegetables" | "opVegetables" | "fieldCrops";

export function Products() {
  const { products: productsSection } = content.home;
  const { categories, hybridVegetables, opVegetables, fieldCrops } = content.products;

  const searchParams = useSearchParams();
  const catParam = searchParams.get("category");
  const urlCategory: CategoryFilter =
    catParam === "all" ||
    catParam === "hybridVegetables" ||
    catParam === "opVegetables" ||
    catParam === "fieldCrops"
      ? catParam
      : "hybridVegetables";

  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter | null>(null);
  const activeCategory: CategoryFilter = selectedCategory ?? urlCategory;
  const [selectedCrop, setSelectedCrop] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [modalProduct, setModalProduct] = useState<ProductItem | null>(null);

  const allProducts = useMemo<ProductItem[]>(
    () => [...hybridVegetables, ...opVegetables, ...fieldCrops],
    [hybridVegetables, opVegetables, fieldCrops]
  );

  const categoryProducts = useMemo<ProductItem[]>(() => {
    switch (activeCategory) {
      case "hybridVegetables":
        return hybridVegetables;
      case "opVegetables":
        return opVegetables;
      case "fieldCrops":
        return fieldCrops;
      default:
        return allProducts;
    }
  }, [activeCategory, allProducts, hybridVegetables, opVegetables, fieldCrops]);

  const cropOptions = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const item of categoryProducts) {
      if (!seen.has(item.crop)) {
        seen.add(item.crop);
        list.push(item.crop);
      }
    }
    return list;
  }, [categoryProducts]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return categoryProducts.filter((item) => {
      if (selectedCrop !== "all" && item.crop !== selectedCrop) {
        return false;
      }
      if (!q) return true;
      const inTitle =
        item.crop.toLowerCase().includes(q) ||
        item.variety.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      const inRemarks = (item.remarks || "").toLowerCase().includes(q);
      const inSpecs = item.specifications.some(
        (s) => s.label.toLowerCase().includes(q) || s.value.toLowerCase().includes(q)
      );
      return inTitle || inRemarks || inSpecs;
    });
  }, [categoryProducts, selectedCrop, searchQuery]);

  const handleCategoryChange = (cat: CategoryFilter) => {
    setSelectedCategory(cat);
    setSelectedCrop("all");
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalProduct(null);
    };
    if (modalProduct) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalProduct]);

  const activeCategoryMeta = categories.find((c) => c.id === activeCategory);

  return (
    <section id="products" className="bg-white py-20 md:py-28 border-t border-primary/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow={productsSection.eyebrow}
          title={productsSection.title}
          description={productsSection.description}
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <button
            type="button"
            onClick={() => handleCategoryChange("all")}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all border",
              activeCategory === "all"
                ? "bg-primary text-white border-primary shadow-md"
                : "bg-section-alt text-primary-dark border-primary/20 hover:border-primary/50"
            )}
            data-cursor-hover
          >
            <Layers className="h-4 w-4" />
            <span>{productsSection.allCategoriesLabel}</span>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-xs",
                activeCategory === "all" ? "bg-white/20 text-white" : "bg-primary/10 text-primary"
              )}
            >
              {allProducts.length}
            </span>
          </button>

          {categories.map((cat) => {
            const count =
              cat.id === "hybridVegetables"
                ? hybridVegetables.length
                : cat.id === "opVegetables"
                ? opVegetables.length
                : fieldCrops.length;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all border",
                  isActive
                    ? "bg-primary text-white border-primary shadow-md"
                    : "bg-section-alt text-primary-dark border-primary/20 hover:border-primary/50"
                )}
                data-cursor-hover
              >
                <Sprout className="h-4 w-4" />
                <span>{cat.label}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-xs",
                    isActive ? "bg-white/20 text-white" : "bg-primary/10 text-primary"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category Description Banner */}
        {activeCategoryMeta && (
          <div className="mb-8 rounded-2xl border border-primary/15 bg-section-alt px-6 py-4">
            <h3 className="font-[family-name:var(--font-manrope)] text-lg font-bold text-accent-red">
              {activeCategoryMeta.label}
            </h3>
            <p className="text-sm text-muted">{activeCategoryMeta.description}</p>
          </div>
        )}

        {/* Search & Crop Type Filter Bar */}
        <div className="mb-10 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={productsSection.searchPlaceholder}
                aria-label={productsSection.searchPlaceholder}
                className="w-full rounded-xl border border-primary/20 bg-section-alt pl-10 pr-9 py-2.5 text-sm text-foreground outline-none transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <p className="text-sm font-semibold text-muted">
              Showing <span className="text-primary-dark font-bold">{filteredProducts.length}</span> of{" "}
              <span className="font-bold">{categoryProducts.length}</span> varieties
            </p>
          </div>

          {/* Crop Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCrop("all")}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-bold transition border",
                selectedCrop === "all"
                  ? "bg-primary-dark text-white border-primary-dark"
                  : "bg-white text-muted border-primary/15 hover:border-primary/40 hover:text-primary-dark"
              )}
            >
              {productsSection.allCropsLabel}
            </button>
            {cropOptions.map((crop) => (
              <button
                key={crop}
                type="button"
                onClick={() => setSelectedCrop(crop)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-bold transition border",
                  selectedCrop === crop
                    ? "bg-primary-dark text-white border-primary-dark"
                    : "bg-white text-muted border-primary/15 hover:border-primary/40 hover:text-primary-dark"
                )}
              >
                {crop}
              </button>
            ))}
          </div>
        </div>

        {/* Product Catalog Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredProducts.map((product) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="group flex flex-col sm:flex-row overflow-hidden rounded-2xl border border-primary/15 bg-section-alt/60 shadow-card transition-all hover:border-primary/40 hover:bg-white hover:shadow-card-hover"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/3] sm:aspect-auto sm:w-52 md:w-56 shrink-0 bg-accent overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.imageAlt || `${product.crop} ${product.variety}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 224px"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-dark shadow-sm">
                    {product.category}
                  </span>
                </div>

                {/* Product Content & Full Specs */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-primary">
                          {product.crop}
                        </p>
                        <h4 className="font-[family-name:var(--font-manrope)] text-lg font-extrabold text-foreground">
                          {product.variety}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => setModalProduct(product)}
                        className="inline-flex items-center gap-1 rounded-lg border border-primary/20 bg-white px-2.5 py-1 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white"
                        aria-label={`View full details for ${product.crop} ${product.variety}`}
                        data-cursor-hover
                      >
                        <Maximize2 className="h-3 w-3" />
                        <span>{productsSection.viewDetailsLabel}</span>
                      </button>
                    </div>

                    {/* Complete Specifications List */}
                    <dl className="mt-3.5 divide-y divide-primary/10 border-t border-primary/10 text-xs">
                      {product.specifications.map((spec, idx) => (
                        <div
                          key={`${product.id}-spec-${idx}`}
                          className="grid grid-cols-12 gap-2 py-1.5"
                        >
                          <dt className="col-span-5 font-semibold text-primary-dark">
                            {spec.label}
                          </dt>
                          <dd className="col-span-7 text-foreground/90 font-medium">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    {product.remarks && (
                      <div className="mt-3 rounded-xl bg-accent/60 px-3 py-2 text-xs text-foreground/90 border border-primary/10">
                        <span className="font-bold text-accent-red">
                          {productsSection.remarksLabel}:{" "}
                        </span>
                        <span>{product.remarks}</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-primary/25 bg-section-alt py-16 text-center">
            <p className="text-base font-semibold text-muted">
              {productsSection.noResultsMessage}
            </p>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {modalProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 md:p-8 shadow-2xl border border-primary/15"
            >
              <button
                type="button"
                onClick={() => setModalProduct(null)}
                aria-label={productsSection.closeModalLabel}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-section-alt text-foreground hover:bg-primary hover:text-white transition"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid gap-6 sm:grid-cols-12 items-start">
                <div className="relative aspect-square sm:col-span-5 overflow-hidden rounded-2xl border border-primary/15 bg-accent">
                  <Image
                    src={modalProduct.image}
                    alt={modalProduct.imageAlt || `${modalProduct.crop} ${modalProduct.variety}`}
                    fill
                    className="object-cover"
                    sizes="300px"
                  />
                </div>

                <div className="sm:col-span-7 space-y-3">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold text-primary">
                    <Tag className="h-3.5 w-3.5 text-accent-red" />
                    <span>{modalProduct.category}</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wider text-primary">
                      {modalProduct.crop}
                    </p>
                    <h3 className="font-[family-name:var(--font-manrope)] text-2xl font-extrabold text-foreground">
                      {modalProduct.variety}
                    </h3>
                  </div>

                  <h4 className="pt-2 text-xs font-bold uppercase tracking-wider text-muted">
                    {productsSection.specificationsHeading}
                  </h4>
                  <dl className="divide-y divide-primary/10 border-t border-b border-primary/10 text-sm">
                    {modalProduct.specifications.map((spec, idx) => (
                      <div key={idx} className="grid grid-cols-12 gap-3 py-2">
                        <dt className="col-span-5 font-semibold text-primary-dark">
                          {spec.label}
                        </dt>
                        <dd className="col-span-7 text-foreground">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>

                  {modalProduct.remarks && (
                    <div className="rounded-xl bg-section-alt p-3.5 text-sm border border-primary/15">
                      <span className="font-bold text-accent-red">
                        {productsSection.remarksLabel}:{" "}
                      </span>
                      <span className="text-foreground">{modalProduct.remarks}</span>
                    </div>
                  )}

                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setModalProduct(null)}
                      className="inline-flex items-center justify-center rounded-xl border border-primary/20 px-5 py-2.5 text-sm font-bold text-primary-dark hover:bg-section-alt"
                    >
                      {productsSection.closeModalLabel}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
