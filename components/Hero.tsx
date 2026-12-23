"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  // Framer Motion Variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const textItemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, x: 50 },
    show: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 0.4, ease: "easeOut" } },
  };

  return (
    <section className="relative flex items-center overflow-hidden bg-brand-blue-deep pt-32 pb-16 lg:pt-36 lg:pb-20">
      {/* Background Elements */}
      {/* 1. Radial gradient top-left */}
      <div className="absolute top-0 left-0 w-full h-[800px] bg-[radial-gradient(circle_at_0%_0%,rgba(255,182,5,0.05)_0%,transparent_50%)] pointer-events-none" />

      {/* 2. Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 182, 5, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 182, 5, 1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* 3. Pure CSS Particle Dots - fixed values to avoid hydration mismatch */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { w: 3.2, h: 2.1, top: 12.4, left: 24.6, dur: 14.2 },
          { w: 2.1, h: 3.5, top: 34.8, left: 67.3, dur: 11.8 },
          { w: 4.1, h: 1.8, top: 56.2, left: 89.1, dur: 16.5 },
          { w: 1.9, h: 2.7, top: 78.5, left: 45.2, dur: 13.1 },
          { w: 3.5, h: 3.1, top: 91.3, left: 12.8, dur: 18.4 },
          { w: 2.8, h: 1.5, top: 23.7, left: 78.4, dur: 12.6 },
          { w: 1.5, h: 4.0, top: 45.1, left: 33.9, dur: 15.9 },
          { w: 3.9, h: 2.3, top: 67.8, left: 56.1, dur: 10.3 },
          { w: 2.4, h: 3.8, top: 88.2, left: 91.7, dur: 17.7 },
          { w: 4.3, h: 1.2, top: 8.6, left: 48.3, dur: 14.8 },
          { w: 1.8, h: 2.9, top: 31.4, left: 6.2, dur: 11.2 },
          { w: 3.1, h: 3.6, top: 52.9, left: 72.5, dur: 19.1 },
          { w: 2.6, h: 1.9, top: 74.3, left: 29.8, dur: 13.7 },
          { w: 4.0, h: 2.5, top: 95.1, left: 60.4, dur: 16.3 },
          { w: 1.7, h: 3.2, top: 18.7, left: 84.6, dur: 12.0 },
          { w: 3.4, h: 4.2, top: 40.5, left: 15.3, dur: 15.4 },
          { w: 2.2, h: 1.6, top: 62.8, left: 38.7, dur: 10.8 },
          { w: 4.4, h: 2.8, top: 83.6, left: 52.1, dur: 18.2 },
          { w: 1.3, h: 3.4, top: 5.2, left: 76.9, dur: 14.6 },
          { w: 3.7, h: 1.1, top: 26.9, left: 97.4, dur: 11.5 },
        ].map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-brand-gold opacity-[0.15]"
            style={{
              width: `${p.w}px`,
              height: `${p.h}px`,
              top: `${p.top}%`,
              left: `${p.left}%`,
              animation: `float-particle ${p.dur}s linear infinite`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN */}
          <motion.div 
            className="col-span-1 lg:col-span-7"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {/* Badge */}
            <motion.div variants={textItemVariants} className="inline-block mb-6 mt-4 lg:mt-0">
              <div className="flex items-center border border-brand-gold/30 bg-brand-gold/5 rounded-full px-4 py-1.5 backdrop-blur-sm">
                <span className="text-xs sm:text-sm font-dm font-medium text-brand-gold tracking-wider uppercase">
                  Trusted by 100+ Businesses Across US &amp; India
                </span>
              </div>
            </motion.div>

            {/* H1 Heading */}
            <h1 className="font-fraunces font-bold tracking-tight text-4xl sm:text-5xl lg:text-6xl leading-[1.15] mb-6">
              <motion.span variants={textItemVariants} className="block text-white pb-1">
                Revenue-Driven
              </motion.span>
              <motion.span variants={textItemVariants} className="block text-[#ffb605] pb-1">
                Digital Marketing
              </motion.span>
              <motion.span variants={textItemVariants} className="block text-white">
                Built for Global Brands
              </motion.span>
            </h1>

            {/* Paragraph */}
            <motion.p 
              variants={textItemVariants} 
              className="font-dm text-base sm:text-lg text-gray-300 max-w-xl mb-8 leading-relaxed"
            >
              We help SMEs and startups in the US, UK, Australia &amp; India generate consistent leads, rank on Google, and build brands people trust. No fluff. Just measurable growth.
            </motion.p>

            {/* CTAs */}
            <motion.div 
              variants={textItemVariants} 
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <Link 
                href="/free-strategy-call"
                className="inline-flex justify-center items-center bg-brand-gold text-brand-ink font-dm font-semibold px-6 py-3.5 rounded-full transition-all duration-300 hover:bg-brand-gold-light hover:shadow-[0_0_20px_rgba(255,182,5,0.4)] text-base"
              >
                Book Free Strategy Call &rarr;
              </Link>
              <Link 
                href="/case-studies"
                className="inline-flex justify-center items-center border border-brand-gold/40 text-brand-gold font-dm px-6 py-3.5 rounded-full transition-all duration-300 hover:bg-brand-gold/10 text-base"
              >
                See Our Results
              </Link>
            </motion.div>

            {/* Micro-stats */}
            <motion.div 
              variants={textItemVariants} 
              className="grid grid-cols-3 gap-4 border-t border-brand-gold/20 pt-6 mt-8 max-w-md"
            >
              <div>
                <div className="font-fraunces text-3xl sm:text-4xl text-brand-gold tracking-wide">100+</div>
                <div className="font-dm text-xs text-gray-400 mt-1">Clients</div>
              </div>
              <div>
                <div className="font-fraunces text-3xl sm:text-4xl text-brand-gold tracking-wide">6</div>
                <div className="font-dm text-xs text-gray-400 mt-1">Countries</div>
              </div>
              <div>
                <div className="font-fraunces text-3xl sm:text-4xl text-brand-gold tracking-wide">Page 1</div>
                <div className="font-dm text-xs text-gray-400 mt-1">Rankings</div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN - Video Player */}
          <motion.div 
            className="flex flex-col mt-12 lg:mt-0 lg:col-span-5 relative justify-center items-center"
            variants={cardVariants}
            initial="hidden"
            animate="show"
          >
            <div 
              className="relative w-full max-w-[280px] aspect-[9/16] rounded-3xl border-4 border-white/10 shadow-[0_20px_50px_rgba(255,182,5,0.2)] overflow-hidden bg-brand-muted backdrop-blur-sm z-10"
              style={{ animation: 'float 5s ease-in-out infinite' }}
            >
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/5lwLH8CPto4?autoplay=1&mute=1&loop=1&playlist=5lwLH8CPto4"
                title="BizBox Story Promo"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            {/* Founder Note Link under YouTube Shorts */}
            <Link
              href="/shay-mehta#how-we-work"
              className="mt-6 z-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-brand-gold/15 border border-brand-gold/30 hover:border-brand-gold text-brand-gold font-dm text-xs sm:text-sm font-semibold transition-all duration-300 shadow-md group"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Founder note: How we work together</span>
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </Link>
            
            {/* Background glowing orb behind the video */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-[350px] bg-brand-gold/20 blur-[100px] rounded-full z-[0] pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
