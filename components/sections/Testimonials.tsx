"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/lib/data/testimonials";

export function Testimonials() {
  return (
    <section className="border-y border-border bg-stone-muted">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-[0.2em] text-accent uppercase">
            Client voices
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal md:text-4xl">
            Trusted by homeowners and growing teams
          </h2>
        </div>

        <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
          {testimonials.map((item, index) => (
            <motion.li
              key={item.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="border-t border-border pt-6"
            >
              <blockquote className="font-display text-lg leading-snug text-charcoal md:text-xl">
                “{item.quote}”
              </blockquote>
              <footer className="mt-6">
                <p className="text-sm font-medium text-charcoal">{item.name}</p>
                <p className="mt-1 text-sm text-muted">
                  {item.role}
                  {item.project ? ` · ${item.project}` : null}
                </p>
              </footer>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
