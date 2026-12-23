"use client";

import { useState, useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  FiSearch,
  FiMousePointer,
  FiTrendingUp,
  FiTarget,
  FiBriefcase,
  FiPieChart,
  FiClipboard,
  FiLayout,
  FiSettings,
  FiLink,
  FiShare2,
  FiPlus,
  FiMinus,
  FiArrowRight,
} from "react-icons/fi";

/* ── Animation variants ─────────────────────────────────────────── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

/* ── Section heading helper ─────────────────────────────────────── */
function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div className="text-center mb-14">
      <span
        className={`font-dm text-brand-gold text-sm uppercase tracking-[0.22em] font-semibold`}
      >
        {eyebrow}
      </span>
      <h2
        className={`font-fraunces text-4xl sm:text-5xl font-bold mt-3 leading-tight ${
          light ? "text-white" : "text-brand-blue-deep"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 font-dm text-base sm:text-lg max-w-2xl mx-auto leading-relaxed ${
            light ? "text-white/65" : "text-gray-500"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ── Value Props ─────────────────────────────────────────── */
const valueProps = [
  { icon: <FiSearch className="w-6 h-6" />, label: "Keyword Research and Optimization" },
  { icon: <FiMousePointer className="w-6 h-6" />, label: "Driving Better Engagement" },
  { icon: <FiTrendingUp className="w-6 h-6" />, label: "Overall Performance" },
  { icon: <FiTarget className="w-6 h-6" />, label: "Target Audience" },
  { icon: <FiBriefcase className="w-6 h-6" />, label: "Strategic Partnerships" },
  { icon: <FiPieChart className="w-6 h-6" />, label: "Detailed Analytics" },
];

/* ── Services data ─────────────────────────────────────────────*/
const servicesIncluded = [
  {
    icon: <FiClipboard className="w-7 h-7" />,
    title: "1. WEBSITE AUDIT",
    desc: "A thorough website audit is the cornerstone of any successful SEO strategy. At BizBox Story, our expert team conducts an in-depth analysis of your website’s current performance to identify strengths, weaknesses, and opportunities for improvement. Our detailed audit report provides actionable insights to enhance your website’s visibility and effectiveness.",
  },
  {
    icon: <FiSearch className="w-7 h-7" />,
    title: "2. KEYWORD RESEARCH & ANALYSIS",
    desc: "Effective SEO begins with precise keyword research and analysis. At BizBox Story, we delve into your industry and target audience to uncover the most relevant and high-impact keywords for your business. We use advanced tools to analyze search volume, competition, and trends, helping you target keywords that drive quality traffic and conversions.",
  },
  {
    icon: <FiLayout className="w-7 h-7" />,
    title: "3. ON PAGE OPTIMIZATION",
    desc: "On-page SEO is vital for making your website content both search engine and user-friendly. BizBox Story’s on-page SEO services focus on optimizing individual web pages to rank higher and earn more relevant traffic. We enhance your meta tags, headers, images, and content with targeted keywords, ensuring each element of your site is perfectly optimized.",
  },
  {
    icon: <FiSettings className="w-7 h-7" />,
    title: "4. TECHNICAL SEO",
    desc: "Technical SEO is crucial for improving your website’s backend performance and ensuring it meets search engine requirements. BizBox Story offers specialized technical SEO services that address factors like site speed, mobile optimization, secure connections, and crawlability. We perform thorough audits and implement best practices to enhance your site’s technical foundation.",
  },
  {
    icon: <FiLink className="w-7 h-7" />,
    title: "5. LINK BUILDING",
    desc: "High-quality backlinks are essential for establishing your website’s authority and improving its search engine rankings. BizBox Story’s link-building services focus on creating strategic, ethical connections with reputable websites. We employ white-hat techniques to acquire valuable backlinks that boost your domain authority and drive referral traffic.",
  },
  {
    icon: <FiShare2 className="w-7 h-7" />,
    title: "6. OFF PAGE SEO",
    desc: "Off-page SEO encompasses all the activities outside your website that influence its search engine rankings. At BizBox Story, our off-page SEO services include strategic link building, social media marketing, and online reputation management. We work to enhance your website’s authority and popularity by fostering quality backlinks and engaging with audiences.",
  },
];

/* ── How we work ─────────────────────────────────────────────────*/
const workSteps = [
  { title: "Diagnose", desc: "Audit your site, rankings, competitors, and tracking." },
  { title: "Architect", desc: "Build a keyword and content plan tied to your revenue pages." },
  { title: "Activate", desc: "Fix technical issues, optimize pages, and publish content." },
  { title: "Optimize", desc: "Review rankings, traffic, and leads, then adjust the plan." },
  { title: "Compound", desc: "Build links, reviews, and new content so results keep growing." },
];

/* ── FAQ data generated as SEO Professional ──────────────────────── */
const faqs = [
  {
    q: "What is the importance of SEO for my business?",
    a: "SEO is essential because it drives high-quality, organic traffic to your website by increasing your visibility on search engines like Google. Unlike paid advertising where traffic stops when funding ends, a strong SEO foundation acts as a long-term asset. It builds credibility, establishes industry authority, and consistently delivers leads to your business completely sustainably.",
  },
  {
    q: "How long does it take to see results from SEO?",
    a: "SEO is a strategic, long-term process. Typically, you can begin to see noticeable improvements in rankings and traffic within 3 to 6 months. However, highly competitive industries may take 6 to 12 months to achieve substantial organic growth. Our focus is on sustainable momentum that compounds and yields a high ROI over time.",
  },
  {
    q: "How does BizBox Story approach keyword research?",
    a: "Our approach integrates data science with user intent. We don't just look for high search volume; we analyze competitive gaps and long-tail opportunities that signal high purchasing intent. By understanding the exact queries your potential customers are searching for, we map those keywords directly to optimized content addressing their specific needs.",
  },
  {
    q: "What makes your link-building strategy effective and safe?",
    a: "We strictly adhere to Google’s Webmaster Guidelines, utilizing 100% white-hat link-building techniques. Our strategy relies on digital PR, high-quality content creation, and genuine outreach to authoritative websites in your niche. We avoid spammy, low-quality directories, preventing algorithmic penalties and instead building robust, authoritative domain strength.",
  },
  {
    q: "Can you guarantee top rankings on Google?",
    a: "No credible SEO agency can guarantee a #1 ranking on Google, as search algorithms are proprietary and constantly evolving. What BizBox Story guarantees is the implementation of proven, data-driven methodologies, ethical optimization strategies, and persistent performance enhancement that significantly elevates your visibility and drives qualified traffic.",
  },
];

/* ═══════════════════════════════════════════════════════════════════
   PAGE COMPONENT
═══════════════════════════════════════════════════════════════════ */
export default function SEOServicesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const heroRef = useRef(null);
  const whatRef = useRef(null);
  const internalRef = useRef(null);
  const faqRef = useRef(null);

  const heroInView = useInView(heroRef, { once: true });
  const whatInView = useInView(whatRef, { once: true, margin: "-80px" });
  const internalInView = useInView(internalRef, { once: true, margin: "-80px" });
  const faqInView = useInView(faqRef, { once: true, margin: "-80px" });

  return (
    <>
            <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "name": "SEO Services",
              "provider": {
                "@type": "Organization",
                "name": "BizBox Story",
                "url": "https://bizboxstory.com"
              },
              "description": "Increase your online visibility with SEO services designed to improve Google rankings, drive organic traffic, and generate more leads."
            }
          ]),
        }}
      />

      {/* ── HERO ──────────────────────────────────────────────────*/}
      <section
        ref={heroRef}
        className="relative min-h-[70vh] flex items-center justify-center overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0a1228 0%, #0f1b3d 45%, #1a2f6b 100%)",
        }}
      >
        {/* Particle dots */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-brand-gold/20"
            style={{
              width: `${4 + (i % 5) * 3}px`,
              height: `${4 + (i % 5) * 3}px`,
              top: `${8 + ((i * 37) % 82)}%`,
              left: `${3 + ((i * 19) % 94)}%`,
              animation: `float-particle ${4 + (i % 4)}s ease-in-out infinite`,
              animationDelay: `${i * 0.25}s`,
            }}
          />
        ))}

        {/* Glow blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-gold/8 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/5 w-72 h-72 bg-emerald-400/8 rounded-full blur-[120px]" />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={heroInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 font-dm text-brand-gold text-sm uppercase tracking-[0.22em] font-semibold mb-5 px-5 py-2 border border-brand-gold/30 rounded-full bg-brand-gold/10 backdrop-blur-sm">
              <FiSearch className="w-4 h-4" /> SEO Services
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-fraunces text-5xl sm:text-6xl lg:text-[4.5rem] font-bold text-white leading-[1.07] mt-2"
          >
            Best <span className="italic text-brand-gold">SEO Services</span><br/>Company
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-7 font-dm text-lg sm:text-xl text-white/65 max-w-3xl mx-auto leading-relaxed"
          >
            At BizBox Story, we offer comprehensive SEO solutions designed to boost your online visibility, drive targeted traffic, and enhance your website’s performance entirely organically.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-12 flex flex-wrap justify-center gap-4"
          >
            <Link
              href="/contact"
              className="font-dm font-semibold px-9 py-4 bg-brand-gold text-brand-ink rounded-full hover:bg-brand-gold-light transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2 text-base"
              style={{ boxShadow: "0 14px 40px rgba(255,182,5,0.4)" }}
            >
              Get Your Free Site Audit <FiArrowRight />
            </Link>
            <Link
              href="#what-we-do"
              className="font-dm font-medium px-9 py-4 border border-white/20 text-white rounded-full hover:bg-white/10 transition-all duration-300 text-base"
            >
              What&apos;s Included ↓
            </Link>
          </motion.div>

          {/* Value Props Strip */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 max-w-5xl mx-auto"
          >
            {valueProps.map((w, i) => (
               <div
               key={i}
               className="bg-white/5 border border-white/10 rounded-2xl px-3 py-4 flex flex-col items-center text-center backdrop-blur-sm hover:bg-white/10 transition-colors"
             >
               <div className="text-brand-gold mb-2">{w.icon}</div>
               <div className="font-dm text-xs text-white/80 font-medium leading-snug">{w.label}</div>
             </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── WHAT'S INCLUDED (6 PILLARS) ────────────────────────────────── */}
      <section
        id="what-we-do"
        ref={whatRef}
        className="py-24 bg-brand-muted"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={whatInView ? "visible" : "hidden"}
          >
            <SectionHeading
              eyebrow="What's Included?"
              title={
                <>
                  Boost your <span className="text-brand-gold italic">online visibility</span>, <br />
                  drive targeted traffic.
                </>
              }
              subtitle="Enhance your website’s performance entirely organically with our powerful suite of expert SEO tools and methodologies."
            />
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            animate={whatInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {servicesIncluded.map((s, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="group bg-white rounded-3xl p-8 border border-brand-border hover:border-brand-gold/40 transition-all duration-500 hover:-translate-y-1 flex flex-col relative overflow-hidden"
                style={{ boxShadow: "0 8px 30px rgba(0,0,0,0.04)" }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(ellipse_at_top_right,rgba(255,182,5,0.08)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-6 group-hover:bg-brand-gold group-hover:text-brand-ink transition-all duration-300 relative z-10">
                  {s.icon}
                </div>

                <h3 className="font-fraunces text-lg font-bold text-brand-blue-deep mb-3 relative z-10">
                  {s.title}
                </h3>
                <p className="font-dm text-gray-500 text-sm leading-relaxed mb-6 flex-1 relative z-10">
                  {s.desc}
                </p>
                
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── INTERNAL LINKING DEEP DIVE ───────────────────────────*/}
      <section 
        ref={internalRef}
        className="py-24 bg-brand-surface border-y border-brand-border overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left: Content & Links */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="font-dm text-brand-gold text-sm uppercase tracking-widest font-semibold">
                Holistic Approach
              </span>
              <h2 className="font-fraunces text-4xl sm:text-5xl font-bold text-brand-blue-deep mt-3 leading-tight">
                Dominate the <span className="text-brand-gold italic">Search Results</span>
              </h2>
              <div className="w-14 h-1 bg-brand-gold mt-6 mb-8 rounded-full" />

              <div className="space-y-6 font-dm text-gray-600 text-base sm:text-lg leading-relaxed">
                <p>
                  While search engine optimization builds the necessary foundation for organic traffic, true dominant performance requires a multi-faceted digital strategy working continuously in tandem.
                </p>
                <p>
                  We merge custom <strong className="text-brand-ink">Content Marketing</strong> campaigns with high-impact <strong className="text-brand-ink">Web Design</strong> to ensure that once visitors organically land on your website, they actually stay and convert into sales.
                </p>
                <p>
                  Explore our broader digital marketing solutions—from paid search management to engaging social marketing—that amplify your organic SEO progress.
                </p>
              </div>

              <div className="mt-10 p-6 bg-brand-muted border border-brand-border rounded-2xl">
                <h4 className="font-dm font-bold text-brand-blue-deep mb-4">Explore Our Related Services</h4>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/services/content-marketing" className="flex items-center justify-between px-4 py-3 bg-white border border-brand-border rounded-xl hover:border-brand-gold transition-colors group">
                    <span className="font-dm text-sm font-semibold text-brand-ink">Content Marketing</span>
                    <FiArrowRight className="text-brand-gold group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link href="/services/graphic-website-design" className="flex items-center justify-between px-4 py-3 bg-white border border-brand-border rounded-xl hover:border-brand-gold transition-colors group">
                    <span className="font-dm text-sm font-semibold text-brand-ink">Website Design</span>
                    <FiArrowRight className="text-brand-gold group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Right: Visual */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-brand-border shadow-md">
                <Image
                  src="/images/services/seo.webp"
                  alt="Search Engine Optimization Strategies and Analytics"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-muted/50 via-transparent to-transparent opacity-60 pointer-events-none" />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── HOW WE WORK ─────────────────────────────────────────*/}
      <section className="py-24 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How We Work"
            title={<>Our Five-Step <span className="text-brand-gold italic">Growth Engine</span></>}
          />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {workSteps.map((step, i) => (
              <li key={step.title} className="bg-brand-muted border border-brand-border rounded-2xl p-6">
                <span className="font-dm text-sm font-bold tracking-widest text-brand-blue-mid">STEP {i + 1}</span>
                <h3 className="font-fraunces text-2xl font-bold text-brand-blue-deep mt-2">{step.title}</h3>
                <p className="font-dm text-[15px] text-gray-600 leading-relaxed mt-2">{step.desc}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-center font-dm text-gray-600 text-base sm:text-lg">
            Want to appear in ChatGPT and Google AI Overviews too? See{" "}
            <Link href="/services/ai-search-optimization" className="font-semibold text-brand-blue-mid underline decoration-brand-gold decoration-2 underline-offset-4">
              AI search optimization (GEO)
            </Link>
            .
          </p>
        </div>
      </section>

      {/* ── FAQ SECTION ─────────────────────────────────────────*/}
      <section
        ref={faqRef}
        className="py-24 bg-brand-muted"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={faqInView ? "visible" : "hidden"}
          >
            <SectionHeading
              eyebrow="Search Engine Optimization Services"
              title={<>Frequently Asked <span className="text-brand-gold italic">Questions</span></>}
              subtitle="Are you interested in improving your Search Engine Optimization strategy? Please get in touch with us today to set up a consultation with our experts."
            />
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            animate={faqInView ? "visible" : "hidden"}
            className="space-y-4"
          >
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="bg-white border border-brand-border rounded-2xl overflow-hidden transition-all duration-300"
                  style={{
                    boxShadow: isOpen ? "0 10px 30px rgba(0,0,0,0.04)" : "none",
                  }}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full text-left px-6 py-5 sm:px-8 sm:py-6 flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <span className="font-fraunces text-lg sm:text-xl font-bold text-brand-blue-deep pr-8">
                      {faq.q}
                    </span>
                    <span className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-muted flex items-center justify-center text-brand-gold transition-transform duration-300">
                      {isOpen ? <FiMinus /> : <FiPlus />}
                    </span>
                  </button>
                  {/* Answer stays in the HTML so search engines and AI tools can read it */}
                  <motion.div
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                        <div className="px-6 pb-6 sm:px-8 sm:pb-8 font-dm text-gray-600 leading-relaxed text-base">
                          {faq.a}
                        </div>
                      </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
          
          <motion.div 
            className="mt-14 text-center"
            variants={fadeUp}
            initial="hidden"
            animate={faqInView ? "visible" : "hidden"}
          >
            <Link
              href="/contact"
              className="font-dm font-semibold px-8 py-4 bg-brand-blue-deep text-white rounded-full hover:bg-brand-ink transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center gap-2"
              style={{ boxShadow: "0 10px 30px rgba(15,27,61,0.2)" }}
            >
              Contact Our Experts
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
