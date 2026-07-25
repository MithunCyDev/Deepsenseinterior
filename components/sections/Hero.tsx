"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { siteConfig } from "@/lib/constants";
import { siteImages } from "@/lib/data/site-images";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-charcoal">
      <div
        className="absolute inset-0 scale-105 bg-cover bg-center"
        style={{ backgroundImage: `url(${siteImages.hero})` }}
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/25"
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-28 pb-16 md:pt-32 md:pb-20">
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
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/70">
            Kishoreganj studio · homes and workplaces nationwide.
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
