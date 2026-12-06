"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { content, resolveNavHref } from "@/lib/content";

export function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { site, navigation, products, contact, footer } = content;
  const logoSrc = footer.logo || site.logo;

  return (
    <footer className="bg-primary-dark text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Contact Info */}
          <div className="space-y-5 lg:col-span-5">
            <Link
              href={isHome ? "#home" : "/#home"}
              className="inline-flex items-center gap-3"
            >
              {logoSrc && (
                <div className="relative flex h-14 w-16 overflow-hidden items-center justify-center rounded-xl bg-white p-1 shrink-0">
                  <Image
                    src={logoSrc}
                    alt={footer.logoAlt || site.name || ""}
                    fill
                    className="object-contain p-0.5"
                    sizes="64px"
                  />
                </div>
              )}
              <div>
                <h3 className="font-[family-name:var(--font-poppins)] font-bold text-lg leading-tight text-white">
                  {site.name}
                </h3>
                {site.tagline && (
                  <p className="text-xs text-accent-lime font-semibold tracking-wide mt-0.5">
                    {site.tagline}
                  </p>
                )}
              </div>
            </Link>

            {site.promotedBy && (
              <p className="text-xs font-bold uppercase tracking-wider text-white/80">
                {site.promotedBy}
              </p>
            )}

            <div className="space-y-3 pt-1 text-sm text-white/80">
              {contact.address && (
                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-accent-lime shrink-0 mt-0.5" />
                  <span>{contact.address}</span>
                </div>
              )}
              {contact.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="flex items-center gap-2.5 hover:text-accent-lime transition-colors"
                  data-cursor-hover
                >
                  <Phone className="h-4 w-4 text-accent-lime shrink-0" />
                  <span>Customer Care: {contact.phone}</span>
                </a>
              )}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-2.5 hover:text-accent-lime transition-colors"
                  data-cursor-hover
                >
                  <Mail className="h-4 w-4 text-accent-lime shrink-0" />
                  <span>{contact.email}</span>
                </a>
              )}
              {contact.website && (
                <a
                  href={contact.websiteUrl || `https://${contact.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-accent-lime transition-colors"
                  data-cursor-hover
                >
                  <Globe className="h-4 w-4 text-accent-lime shrink-0" />
                  <span>{contact.website}</span>
                </a>
              )}
            </div>
          </div>

          {/* Column 2: 5 Main Navigation Links */}
          <div className="space-y-4 lg:col-span-3 lg:pl-4">
            {footer.quickLinksTitle && (
              <h4 className="text-xs font-bold uppercase tracking-wider text-white/50">
                {footer.quickLinksTitle}
              </h4>
            )}
            <ul className="space-y-2.5">
              {navigation.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <Link
                    href={resolveNavHref(link.href, isHome)}
                    className="text-sm text-white/80 transition hover:text-accent-lime"
                    data-cursor-hover
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Product Categories */}
          <div className="space-y-4 lg:col-span-4">
            {footer.categoriesTitle && (
              <h4 className="text-xs font-bold uppercase tracking-wider text-white/50">
                {footer.categoriesTitle}
              </h4>
            )}
            <ul className="space-y-2.5">
              {products.categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${cat.id}`}
                    className="text-sm text-white/80 transition hover:text-accent-lime block"
                    data-cursor-hover
                  >
                    <span>{cat.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>{footer.copyrightText}</p>
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
