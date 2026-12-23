import Link from "next/link";
import GuidePage, { guideMetadata, type GuideMeta } from "@/components/GuidePage";

const guide: GuideMeta = {
  path: "/services/ai-search-optimization",
  type: "Service",
  title: "AI Search Optimization (GEO) Services | BizBox Story",
  description:
    "Help your business get cited in ChatGPT, Perplexity, Gemini, and Google AI Overviews with clear content, structured data, and consistent business facts.",
  eyebrow: "AI Search Optimization",
  h1: "AI Search Optimization (GEO) for Local Service Businesses",
  answer:
    "Generative engine optimization (GEO) helps a business get cited in AI answers from ChatGPT, Perplexity, Gemini, and Google AI Overviews. For contractors it means clear service pages, quotable answers, consistent business details across the web, and structured data. BizBox Story runs GEO alongside local SEO, because both depend on clear and trusted business information.",
  crumb: "AI Search Optimization",
  parent: { name: "Services", path: "/services" },
  datePublished: "2026-12-23",
  faqs: [
    {
      q: "Do I still need SEO if I do GEO?",
      a: "Yes. AI tools draw heavily on pages that are already well structured, trusted, and indexed. Strong SEO makes GEO work better.",
    },
    {
      q: "How do you measure GEO results?",
      a: "We run the same set of customer questions in each AI tool on a regular schedule and record whether your business is mentioned. We pair that with referral traffic from AI tools in your analytics.",
    },
    {
      q: "How long does GEO take?",
      a: "It varies by tool and by how often your pages are re-crawled. Corrections to facts and structured data tend to show up sooner, while new content usually needs a few months to be found and cited.",
    },
    {
      q: "Can you guarantee that ChatGPT will recommend my business?",
      a: "No. AI answers change from one user and one day to the next, and no agency controls them. We can improve the content, facts, and third-party mentions these tools rely on, and show you how often you appear.",
    },
  ],
  ctaHeading: "Find Out Whether AI Tools Recommend You",
  ctaText: "On a free 30-minute call, we'll look at how your business shows up in AI answers for the questions your customers ask.",
  related: [
    { name: "SEO Services", href: "/services/seo-services" },
    { name: "Home Services Marketing", href: "/industries/home-services-marketing" },
    { name: "GEO vs AEO vs AI SEO explained", href: "/geo-vs-aeo-vs-ai-seo-what-does-your-business-actually-need-in-2026" },
    { name: "Google Maps 3-Pack Guide", href: "/google-maps-ranking-contractors" },
  ],
};

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <h2>How AI Tools Choose Which Businesses to Mention</h2>
      <p>AI tools don&apos;t publish a ranking formula, but the businesses they mention tend to share four traits:</p>
      <ul>
        <li><strong>Direct answers.</strong> Their pages answer a specific question clearly, near the top.</li>
        <li><strong>Matching facts.</strong> Name, address, phone, and services are the same everywhere online.</li>
        <li><strong>Third-party mentions.</strong> Reviews, directories, and other sites talk about them.</li>
        <li><strong>Readable structure.</strong> Clean headings and structured data explain who the business is and what it offers.</li>
      </ul>

      <h2>What We Deliver</h2>
      <ol>
        <li><strong>AI visibility audit.</strong> We test real customer questions in ChatGPT, Perplexity, Gemini, Claude, and Google AI Overviews.</li>
        <li><strong>Answer-first content.</strong> Service pages, FAQs, and comparison pages written so a clear answer can be quoted.</li>
        <li><strong>Structured data.</strong> Organization, Service, FAQPage, and Article schema.</li>
        <li><strong>Fact consistency.</strong> Name, address, phone, and key facts aligned across your site and directories.</li>
        <li><strong>Visibility reporting.</strong> Which questions mention you, which mention competitors, and what we&apos;ll work on next.</li>
      </ol>

      <h2>GEO, AEO, and SEO: What&apos;s the Difference?</h2>
      <p>
        SEO helps you rank in search results. AEO helps you win direct answers. GEO helps you get cited in AI-generated
        answers. They share the same foundation, which is why we rarely recommend one without the others. For the full
        comparison, read{" "}
        <Link href="/geo-vs-aeo-vs-ai-seo-what-does-your-business-actually-need-in-2026">GEO vs AEO vs AI SEO</Link>.
      </p>

      <h2>Who It&apos;s For</h2>
      <p>
        GEO suits businesses whose customers research before they call: contractors, clinics, agencies, and other local
        services. If your website has thin service pages or your Google Business Profile is incomplete, we&apos;ll usually
        start with <Link href="/services/seo-services">SEO</Link> and{" "}
        <Link href="/services/google-my-business">Google Business Profile</Link> work, because AI tools lean on the same signals.
      </p>
    </GuidePage>
  );
}
