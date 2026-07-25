"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { siteConfig } from "@/lib/constants";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2400&q=80";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-end overflow-hidden bg-charcoal">
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/25"
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 pt-36 md:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            {siteConfig.name}
          </p>
          <h1 className="mt-5 max-w-xl font-display text-xl font-medium text-white/90 sm:text-2xl">
            Interiors that feel calm, lived-in, and made for Bangladesh.
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-white/70">
            {siteConfig.tagline}. Based in Kishoreganj, serving homes and
            workplaces across Bangladesh.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/projects">View projects</ButtonLink>
            <ButtonLink href="/contact" variant="outlineLight">
              Get consultation
            </ButtonLink>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
