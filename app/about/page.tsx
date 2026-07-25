import type { Metadata } from "next";
import Image from "next/image";
import { PageBanner } from "@/components/layout/PageBanner";
import { CtaBand } from "@/components/sections/CtaBand";
import { siteConfig } from "@/lib/constants";
import { teamMembers, values } from "@/lib/data/team";

export const metadata: Metadata = {
  title: "About",
  description: `Meet ${siteConfig.name}—a Kishoreganj interior studio designing homes and workplaces across Bangladesh.`,
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About Us"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        image="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2000&q=80"
      />

      <section className="bg-stone">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-accent uppercase">
              Our story
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal md:text-4xl">
              A studio rooted in Kishoreganj, designed for real life
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Deepsense Interior began with a simple belief: beautiful rooms
              should still work for monsoon humidity, multi-generational homes,
              and busy Bangladeshi schedules. We design with empathy first—then
              materials, light, and detail.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Today we partner with homeowners, café founders, and growing teams
              across Bangladesh, delivering interiors that feel considered from
              the first sketch to the last cushion.
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80"
              alt="Interior designer reviewing material samples"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-stone-muted">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:py-24">
          <div>
            <h2 className="font-display text-2xl font-semibold text-charcoal">
              Mission
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              To create interiors that deepen everyday comfort—calm to come home
              to, inspiring to work in, and practical for Bangladesh’s climate
              and culture.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-charcoal">
              Vision
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              To be the trusted design partner for thoughtful homes and
              workplaces across the country—known for clarity, craft, and
              lasting material choices.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-stone">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <h2 className="font-display text-3xl font-semibold text-charcoal">
            Why Deepsense
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="border-t border-border pt-6">
                <h3 className="font-display text-xl font-semibold text-charcoal">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone-muted">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-accent uppercase">
              Team
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal">
              People behind the spaces
            </h2>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <article key={member.name}>
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-charcoal">
                  {member.name}
                </h3>
                <p className="text-sm text-accent">{member.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
