"use client";

import { motion } from "framer-motion";
import { Building2, Globe, Mail, MapPin, Phone, Sprout } from "lucide-react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { content } from "@/lib/content";
import { slideFromLeft, slideFromRight } from "@/lib/animations";

export function Contact() {
  const { contact: contactInfo, home } = content;
  const { contact: contactSection } = home;
  const { infoLabels, map } = contactSection;

  const contactCards = [
    { icon: Building2, label: infoLabels.company, value: contactInfo.company },
    { icon: Sprout, label: infoLabels.promotedBy, value: contactInfo.promotedBy },
    { icon: Phone, label: infoLabels.phone, value: contactInfo.phone, href: `tel:${contactInfo.phone}` },
    { icon: Mail, label: infoLabels.email, value: contactInfo.email, href: `mailto:${contactInfo.email}` },
    {
      icon: Globe,
      label: infoLabels.website,
      value: contactInfo.website,
      href: contactInfo.websiteUrl || `https://${contactInfo.website}`,
      external: true,
    },
    { icon: MapPin, label: infoLabels.address, value: contactInfo.address, fullWidth: true },
  ].filter((card) => card.value);

  return (
    <section id="contact" className="bg-section-alt py-20 md:py-28 border-t border-primary/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow={contactSection.eyebrow}
          title={contactSection.title}
          description={contactSection.description}
        />

        <div className="grid gap-10 lg:grid-cols-12 items-stretch">
          {/* Corporate Contact Cards */}
          <motion.div
            variants={slideFromLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-6 grid gap-4 sm:grid-cols-2 content-start"
          >
            {contactCards.map((card, idx) => (
              <div
                key={`${card.label}-${idx}`}
                className={`flex gap-3.5 rounded-2xl border border-primary/15 bg-white p-5 shadow-sm transition hover:border-primary/35 hover:shadow-card ${
                  card.fullWidth ? "sm:col-span-2" : ""
                }`}
                data-cursor-hover
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                  <card.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-accent-red">
                    {card.label}
                  </p>
                  {card.href ? (
                    <a
                      href={card.href}
                      target={card.external ? "_blank" : undefined}
                      rel={card.external ? "noopener noreferrer" : undefined}
                      className="mt-1 block break-words text-sm font-semibold text-foreground hover:text-primary transition-colors"
                    >
                      {card.value}
                    </a>
                  ) : (
                    <p className="mt-1 break-words text-sm font-semibold text-foreground leading-relaxed">
                      {card.value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Map / Corporate Location Visual */}
          <motion.div
            variants={slideFromRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-3xl border border-primary/15 bg-white shadow-card">
              {map.embedUrl ? (
                <iframe
                  src={map.embedUrl}
                  title={map.title || "Location Map"}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : map.image ? (
                <div className="relative h-full min-h-[300px] w-full">
                  <Image
                    src={map.image}
                    alt={map.title || contactInfo.company}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/85 via-primary-dark/25 to-transparent flex flex-col justify-end p-6 text-white">
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent-lime mb-1">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>Corporate Headquarters</span>
                    </div>
                    <p className="font-[family-name:var(--font-manrope)] text-lg font-bold">
                      {map.title}
                    </p>
                    <p className="text-xs text-white/85 mt-1">{map.subtitle}</p>
                  </div>
                </div>
              ) : null}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
