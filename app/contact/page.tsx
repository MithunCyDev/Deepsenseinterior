import type { Metadata } from "next";
import { PageBanner } from "@/components/layout/PageBanner";
import { ContactForm } from "@/components/sections/ContactForm";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${siteConfig.name} in Kishoreganj for interior design consultations, site visits, and project quotes.`,
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact Us"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        image="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2000&q=80"
      />

      <section className="bg-stone">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-accent uppercase">
              Get in touch
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-charcoal">
              Tell us about your space
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Share a few details and we will follow up with next steps. Prefer
              messaging? Reach us on WhatsApp during studio hours.
            </p>

            <dl className="mt-10 space-y-6 text-sm">
              <div>
                <dt className="tracking-[0.12em] text-muted uppercase">
                  Studio
                </dt>
                <dd className="mt-1 text-charcoal">
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.line2}
                </dd>
              </div>
              <div>
                <dt className="tracking-[0.12em] text-muted uppercase">
                  Phone
                </dt>
                <dd className="mt-1">
                  <a
                    href={siteConfig.phoneHref}
                    className="text-charcoal hover:text-accent"
                  >
                    {siteConfig.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="tracking-[0.12em] text-muted uppercase">
                  Email
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-charcoal hover:text-accent"
                  >
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="tracking-[0.12em] text-muted uppercase">
                  Hours
                </dt>
                <dd className="mt-1 text-charcoal">{siteConfig.hours}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={siteConfig.whatsapp}
                className="inline-flex border border-border px-5 py-3 text-sm text-charcoal transition hover:border-charcoal"
              >
                Chat on WhatsApp
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex border border-border px-5 py-3 text-sm text-charcoal transition hover:border-charcoal"
              >
                Facebook page
              </a>
            </div>
          </div>

          <div className="border border-border bg-white p-6 md:p-8">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="bg-stone-muted">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-2xl font-semibold text-charcoal">
            Find us
          </h2>
          <p className="mt-2 text-sm text-muted">
            Map placeholder — replace with your Google Maps embed when ready.
          </p>
          <div className="mt-6 aspect-[21/9] overflow-hidden border border-border bg-stone">
            <iframe
              title="Deepsense Interior location map"
              src="https://maps.google.com/maps?q=Pourosova%20mur%20College%20Road%20Kishoreganj%20Sadar&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="h-full w-full border-0 grayscale"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
