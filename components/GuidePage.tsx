import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowRight, FiChevronDown, FiChevronRight, FiPhone } from "react-icons/fi";

const SITE_URL = "https://bizboxstory.com";

export type GuideMeta = {
  path: string;
  type: "Service" | "Article";
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  answer: string;
  crumb: string;
  parent?: { name: string; path: string };
  datePublished: string;
  faqs: { q: string; a: string }[];
  ctaHeading: string;
  ctaText: string;
  related: { name: string; href: string }[];
};

export function guideMetadata(guide: GuideMeta): Metadata {
  const url = `${SITE_URL}${guide.path}`;
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: { title: guide.title, description: guide.description, url, type: guide.type === "Article" ? "article" : "website" },
  };
}

function buildSchema(guide: GuideMeta) {
  const url = `${SITE_URL}${guide.path}`;
  const organization = { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "BizBox Story", url: SITE_URL };
  const crumbs = [
    { name: "Home", item: `${SITE_URL}/` },
    ...(guide.parent ? [{ name: guide.parent.name, item: `${SITE_URL}${guide.parent.path}` }] : []),
    { name: guide.crumb, item: url },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      guide.type === "Service"
        ? {
            "@type": "Service",
            "@id": `${url}#service`,
            name: guide.crumb,
            serviceType: guide.h1,
            description: guide.description,
            url,
            provider: organization,
            areaServed: ["US", "GB", "AU", "CA", "AE", "IN"],
          }
        : {
            "@type": "Article",
            headline: guide.h1,
            description: guide.description,
            image: `${SITE_URL}/images/home-services/home-services-hub.jpg`,
            datePublished: `${guide.datePublished}T00:00:00+05:30`,
            dateModified: `${guide.datePublished}T00:00:00+05:30`,
            author: { "@type": "Person", name: "Shailesh (Shay) Mehta", url: `${SITE_URL}/shay-mehta` },
            publisher: { ...organization, logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo.png` } },
            mainEntityOfPage: url,
          },
      {
        "@type": "FAQPage",
        mainEntity: guide.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.item })),
      },
    ],
  };
}

// Styles plain h2, p, list, and table tags inside a guide's body
const bodyStyles = [
  "font-dm text-base leading-relaxed text-gray-600 sm:text-lg",
  "[&_h2]:mt-14 [&_h2]:mb-4 [&_h2]:font-fraunces [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:leading-tight [&_h2]:text-brand-blue-deep sm:[&_h2]:text-4xl",
  "[&_p]:mt-4 [&_strong]:text-brand-ink",
  "[&_ul]:mt-5 [&_ul]:list-disc [&_ul]:space-y-3 [&_ul]:pl-6 [&_ol]:mt-5 [&_ol]:list-decimal [&_ol]:space-y-3 [&_ol]:pl-6 [&_li]:marker:font-bold [&_li]:marker:text-brand-gold",
  "[&_a]:font-semibold [&_a]:text-brand-blue-mid [&_a]:underline [&_a]:decoration-brand-gold [&_a]:decoration-2 [&_a]:underline-offset-4",
  "[&_table]:w-full [&_table]:min-w-[640px] [&_table]:border-collapse [&_table]:text-left [&_table]:text-[15px]",
  "[&_th]:bg-brand-blue-deep [&_th]:p-4 [&_th]:font-semibold [&_th]:text-white [&_td]:border-t [&_td]:border-brand-border [&_td]:p-4 [&_td]:align-top [&_td:first-child]:font-semibold [&_td:first-child]:text-brand-blue-deep",
].join(" ");

export function GuideTable({ children }: { children: React.ReactNode }) {
  return <div className="mt-6 overflow-x-auto rounded-2xl border border-brand-border shadow-sm">{children}</div>;
}

export default function GuidePage({ guide, children }: { guide: GuideMeta; children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildSchema(guide)).replace(/</g, "\\u003c") }}
      />

      <article>
        <header className="relative overflow-hidden bg-brand-blue-deep">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-gold/10 blur-[100px]" />
          <div className="relative mx-auto max-w-4xl px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pb-20 lg:pt-24">
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 font-dm text-sm text-white/60">
              <Link href="/" className="transition-colors hover:text-brand-gold">Home</Link>
              <FiChevronRight className="h-3.5 w-3.5" />
              {guide.parent && (
                <>
                  <Link href={guide.parent.path} className="transition-colors hover:text-brand-gold">{guide.parent.name}</Link>
                  <FiChevronRight className="h-3.5 w-3.5" />
                </>
              )}
              <span className="text-white/90">{guide.crumb}</span>
            </nav>
            <span className="font-dm text-sm font-semibold uppercase tracking-[0.22em] text-brand-gold">{guide.eyebrow}</span>
            <h1 className="mt-3 font-fraunces text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl">{guide.h1}</h1>
            <div className="mt-8 flex flex-col flex-wrap gap-3 sm:flex-row">
              <Link
                href="/free-strategy-call"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand-gold px-7 py-4 font-dm font-bold text-brand-ink transition-colors hover:bg-brand-gold-light"
              >
                Book a Free Strategy Call <FiArrowRight />
              </Link>
              <a
                href="tel:+15087868636"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/25 px-7 py-4 font-dm font-semibold text-white transition-colors hover:border-brand-gold hover:text-brand-gold"
              >
                <FiPhone /> +1-508-786-8636
              </a>
            </div>
          </div>
        </header>

        <div className="bg-brand-surface py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <p className="border-l-4 border-brand-gold pl-5 font-fraunces text-xl font-semibold leading-relaxed text-brand-blue-deep sm:pl-7 sm:text-2xl">
              {guide.answer}
            </p>
            <div className={bodyStyles}>{children}</div>
          </div>
        </div>

        <section className="bg-brand-muted py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-fraunces text-3xl font-bold text-brand-blue-deep sm:text-4xl">Frequently Asked Questions</h2>
            <div className="mt-10 space-y-4">
              {guide.faqs.map((faq, i) => (
                <details key={faq.q} open={i === 0} className="group rounded-2xl bg-white p-5 shadow-sm sm:p-6">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-fraunces text-lg font-bold text-brand-blue-deep [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <FiChevronDown className="mt-1 h-5 w-5 flex-shrink-0 text-brand-gold transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 font-dm text-[15px] leading-relaxed text-gray-600 sm:text-base">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-brand-surface py-14 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-center font-fraunces text-2xl font-bold text-brand-blue-deep sm:text-3xl">Keep Reading</h2>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {guide.related.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="flex items-center justify-between gap-3 rounded-xl border border-brand-border px-5 py-4 font-dm font-semibold text-brand-blue-deep transition-colors hover:border-brand-gold hover:bg-brand-gold-dim"
                >
                  {r.name} <FiArrowRight className="flex-shrink-0 text-brand-gold" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-brand-blue-deep py-16 text-center sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-fraunces text-3xl font-bold leading-tight text-white sm:text-4xl">{guide.ctaHeading}</h2>
            <p className="mt-4 font-dm text-base leading-relaxed text-white/80 sm:text-lg">{guide.ctaText}</p>
            <Link
              href="/free-strategy-call"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-gold px-8 py-4 font-dm font-bold text-brand-ink transition-colors hover:bg-brand-gold-light"
            >
              Book a Free Strategy Call <FiArrowRight />
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
