import Link from "next/link";
import GuidePage, { guideMetadata, type GuideMeta } from "@/components/GuidePage";

const guide: GuideMeta = {
  path: "/google-maps-ranking-contractors",
  type: "Article",
  title: "Google Maps 3-Pack Guide for Contractors | BizBox Story",
  description:
    "A step-by-step guide to Google Business Profile, reviews, and local signals for roofers, HVAC companies, electricians, and other trades.",
  eyebrow: "Contractor Guide",
  h1: "How Contractors Get Into the Google Maps 3-Pack",
  answer:
    "Google ranks local businesses by relevance, distance, and prominence. Contractors improve their Maps position by completing every Google Business Profile field, choosing accurate categories, setting service areas, earning steady new reviews, and keeping name, address, and phone identical across directories.",
  crumb: "Google Maps 3-Pack Guide",
  parent: { name: "Home Services Marketing", path: "/industries/home-services-marketing" },
  datePublished: "2026-12-23",
  faqs: [
    {
      q: "How long does it take to reach the Google Maps top 3?",
      a: "Most contractors should plan on several months. It depends on how competitive your town is, how many reviews your competitors have, and how close you are to the person searching.",
    },
    {
      q: "How do I get more Google reviews for my contracting business?",
      a: "Ask every customer soon after the job, send a text with your direct review link, and add a QR code to invoices. Ask all customers, not only happy ones, and never offer a reward: Google's policies prohibit both filtering out unhappy customers and paying for reviews.",
    },
    {
      q: "Can I rank in a town where I don't have an office?",
      a: "Sometimes, but distance works against you. A strong service page for that town, reviews from customers there, and Local Services Ads help. Don't use a fake or virtual office address, because Google can suspend the profile.",
    },
  ],
  ctaHeading: "See Where You Rank on Google Maps",
  ctaText: "On a free 30-minute call, we'll check your visibility across your service area and show you what's holding it back.",
  related: [
    { name: "Google Business Profile Services", href: "/services/google-my-business" },
    { name: "Cost per Booked Job Guide", href: "/cost-per-booked-job" },
    { name: "Enterprise Cleaning Corp Case Study", href: "/case-studies/enterprise-cleaning-corp" },
    { name: "Home Services Marketing", href: "/industries/home-services-marketing" },
  ],
};

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <h2>The Three Ranking Factors</h2>
      <ul>
        <li><strong>Relevance:</strong> how well your profile matches the search.</li>
        <li><strong>Distance:</strong> how close you are to the searcher or the place they typed.</li>
        <li><strong>Prominence:</strong> how well known you are, based on reviews, links, and mentions.</li>
      </ul>
      <p>You can&apos;t change distance, so the work goes into relevance and prominence.</p>

      <h2>Google Business Profile Checklist</h2>
      <ul>
        <li>Correct primary category, plus secondary categories for work you actually do</li>
        <li>Every service listed with a short description</li>
        <li>Service areas set to the towns you really cover</li>
        <li>Hours, phone, and website filled in and up to date</li>
        <li>At least 10 real job photos, with new ones added regularly</li>
        <li>Regular posts about recent work or seasonal services</li>
        <li>The same name, address, and phone on your website and every directory</li>
      </ul>

      <h2>A Simple Review Routine</h2>
      <ol>
        <li>Ask every customer within 24 hours of finishing the job.</li>
        <li>Send a text with your direct review link.</li>
        <li>Add a QR code to invoices for customers who miss the text.</li>
        <li>Reply to every review, good or bad, within a couple of days.</li>
      </ol>

      <h2>Launching in a New City With No Reviews</h2>
      <p>Your first 90 days are about earning proof in the new area:</p>
      <ol>
        <li>Add the new towns to your service areas and build a dedicated page for the location.</li>
        <li>Run Local Services Ads or search ads to win the first jobs.</li>
        <li>Ask each new customer for a review. Ten in the first 90 days is a reasonable target.</li>
        <li>Publish photos and short write-ups of local jobs as you complete them.</li>
      </ol>

      <h2>Case Study: Enterprise Cleaning Corp</h2>
      <p>
        Enterprise Cleaning Corp, a commercial cleaning company serving Massachusetts, Rhode Island, and New Hampshire,
        reached top 3 local search rankings and grew local leads by 185% with BizBox Story.{" "}
        <Link href="/case-studies/enterprise-cleaning-corp">Read the Enterprise Cleaning Corp case study</Link>.
      </p>
    </GuidePage>
  );
}
