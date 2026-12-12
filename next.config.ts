import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cms.bizboxstory.com',
      },
      {
        protocol: 'https',
        hostname: 'bizboxstory.com',
      },
    ],
  },
  async redirects() {
    return [
      // Old WordPress URLs that still get crawled or linked
      { source: '/seo-services', destination: '/services/seo-services', permanent: true },
      { source: '/google-my-business', destination: '/services/google-my-business', permanent: true },
      { source: '/brand-presence-consulting', destination: '/services/brand-presence-consulting', permanent: true },
      { source: '/services/brand-presence', destination: '/services/brand-presence-consulting', permanent: true },
      { source: '/services/ai-seo', destination: '/services/seo-services', permanent: true },
      { source: '/graphic-website-design', destination: '/services/graphic-website-design', permanent: true },
      { source: '/lead-generation', destination: '/services/lead-generation', permanent: true },
      { source: '/content-marketing-3', destination: '/services/content-marketing', permanent: true },
      { source: '/our-services', destination: '/services', permanent: true },
      { source: '/email-marketing', destination: '/services', permanent: true },
      { source: '/why-choose-us', destination: '/about', permanent: true },
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/terms', destination: '/terms-and-conditions', permanent: true },
      { source: '/refund-policy', destination: '/terms-and-conditions', permanent: true },
      { source: '/social-media-management', destination: '/services/social-media-management', permanent: true },
      { source: '/google-facebook-ads-management', destination: '/services/google-facebook-ads', permanent: true },
      { source: '/digital-marketing-services-in-gurgaon', destination: '/best-seo-company-gurgaon', permanent: true },
      // Old or renamed blog post slugs
      { source: '/6-effective-seo-strategies-for-e-commerce-businesses-seo-company-in-india', destination: '/effective-seo-strategies-for-e-commerce-businesses', permanent: true },
      { source: '/a-complete-guide-to-add-yourself-to-google-search-2025', destination: '/google-business-profile-in-2026-every-major-update-why-suspensions-are-spiking-and-how-to-stay-visible-in-the-gemini-era', permanent: true },
      { source: '/ai-marketing-traditional-businesses', destination: '/impact-of-ai-on-small-businesses', permanent: true },
      { source: '/aiseo-aso-geo-differences', destination: '/geo-vs-aeo-vs-ai-seo-what-does-your-business-actually-need-in-2026', permanent: true },
      { source: '/hire-right-seo-agency', destination: '/diy-seo-failed-how-to-hire-the-right-seo-ads-agency-that-gets-time-zones-right-3-must-ask-questions', permanent: true },
      { source: '/instagram-hashtags-ultimate-instagram-hashtag-guide-2025', destination: '/instagram-hashtags-ultimate-instagram-hashtag-guide-2026', permanent: true },
      { source: '/the-impact-of-ai-on-small-businesses-a-game-changer-for-2024-and-beyond', destination: '/the-impact-of-ai-on-small-businesses-a-game-changer-for-2025-and-beyond', permanent: true },
      { source: '/the-impact-of-ai-on-small-businesses-opportunities-challenges-and-how-to-make-2025-a-year-of-change', destination: '/impact-of-ai-on-small-businesses', permanent: true },
      {
        source: '/industries',
        destination: '/industries/home-services-marketing',
        permanent: false,
      },
      {
        source: '/us',
        destination: '/digital-marketing-agency-united-states',
        permanent: true,
      },
      {
        source: '/digital-marketing-agency-united-kingdom',
        destination: '/uk',
        permanent: true,
      },
      {
        source: '/au',
        destination: '/digital-marketing-agency-australia',
        permanent: true,
      },
      {
        source: '/ca',
        destination: '/digital-marketing-agency-canada',
        permanent: true,
      },
      {
        source: '/ae',
        destination: '/digital-marketing-agency-dubai',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
