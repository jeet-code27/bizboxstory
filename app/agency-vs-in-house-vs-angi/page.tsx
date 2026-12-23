import Link from "next/link";
import GuidePage, { GuideTable, guideMetadata, type GuideMeta } from "@/components/GuidePage";

const guide: GuideMeta = {
  path: "/agency-vs-in-house-vs-angi",
  type: "Article",
  title: "Agency vs In-House vs Angi for Contractors | BizBox Story",
  description:
    "Compare lead marketplaces like Angi, an in-house marketer, and a marketing agency on cost, control, skills, and who owns the results.",
  eyebrow: "Contractor Guide",
  h1: "Marketing Agency, In-House Marketer, or Angi: Which Fits a Contracting Business?",
  answer:
    "Lead marketplaces such as Angi can bring jobs quickly, but leads are often shared with other contractors and you build no lasting asset. An in-house marketer gives you control but costs a full salary. An agency spreads SEO, ads, and tracking across a team. Most growing contractors do best owning their channels and using marketplaces to fill gaps.",
  crumb: "Agency vs In-House vs Angi",
  parent: { name: "Home Services Marketing", path: "/industries/home-services-marketing" },
  datePublished: "2026-12-23",
  faqs: [
    {
      q: "Should I stop paying Angi and invest in local SEO instead?",
      a: "Not all at once. Local SEO takes months to build, so keep marketplace spend steady while it grows. Then compare cost per booked job across channels and move budget to whichever is lowest.",
    },
    {
      q: "Is an agency cheaper than an in-house marketer?",
      a: "Often, for a small or mid-sized contractor, because one agency fee covers several skills while a hire adds salary, benefits, and software. Ask for written quotes and compare them with the full cost of a hire, not just the salary.",
    },
    {
      q: "Who owns the results if I leave an agency?",
      a: "You do, if the website, Google Business Profile, and ad accounts are in your business's name. Check this before you sign with any agency.",
    },
  ],
  ctaHeading: "Not Sure Which Fits?",
  ctaText: "Tell us your trade, area, and crew size on a free 30-minute call, and we'll give you a straight answer.",
  related: [
    { name: "Cost per Booked Job Guide", href: "/cost-per-booked-job" },
    { name: "Red Flags When Hiring an Agency", href: "/hire-right-seo-agency" },
    { name: "Home Services Marketing", href: "/industries/home-services-marketing" },
    { name: "Google Maps 3-Pack Guide", href: "/google-maps-ranking-contractors" },
  ],
};

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <h2>Side-by-Side Comparison</h2>
      <GuideTable>
        <table>
          <thead>
            <tr><th scope="col">&nbsp;</th><th scope="col">Lead marketplace</th><th scope="col">In-house marketer</th><th scope="col">Agency</th></tr>
          </thead>
          <tbody>
            <tr><td>Cost model</td><td>Per lead, sometimes plus membership</td><td>Salary, benefits, and tools</td><td>Monthly fee, with ad spend separate</td></tr>
            <tr><td>Speed to first leads</td><td>Fast</td><td>Slow, after hiring and ramp-up</td><td>Days for ads, months for SEO</td></tr>
            <tr><td>Lead quality</td><td>Often shared, mixed quality</td><td>Exclusive, depends on skill</td><td>Exclusive, depends on the agency</td></tr>
            <tr><td>Skills covered</td><td>None beyond the lead</td><td>Usually one or two</td><td>SEO, ads, design, and tracking</td></tr>
            <tr><td>Who owns the assets</td><td>The marketplace</td><td>You</td><td>You, if accounts are in your name</td></tr>
            <tr><td>Best for</td><td>Filling gaps fast</td><td>Larger companies</td><td>Most growing contractors</td></tr>
          </tbody>
        </table>
      </GuideTable>

      <h2>When a Lead Marketplace Makes Sense</h2>
      <p>
        Use one when you need jobs this week, are new to an area, or have spare crew capacity. Treat it as short-term while
        you build your own channels, and track booked jobs so you know what each one really cost.
      </p>

      <h2>When to Hire In-House</h2>
      <p>
        Hire when you have several locations and enough work to keep a full-time marketer busy. Even then, many companies
        pair an in-house manager with an agency for specialist skills such as paid search.
      </p>

      <h2>When an Agency Fits</h2>
      <p>
        An agency fits when you want SEO, ads, Google Business Profile, and tracking handled together without hiring a team.
        Check that it works inside your accounts and reports booked jobs, not just clicks. Our list of{" "}
        <Link href="/hire-right-seo-agency">red flags when hiring an agency</Link> covers what to ask.
      </p>

      <h2>How to Move Off Lead Marketplaces Gradually</h2>
      <ol>
        <li>Keep marketplace spend steady while SEO and Local Services Ads build up.</li>
        <li>Track <Link href="/cost-per-booked-job">cost per booked job</Link> for every channel, every month.</li>
        <li>Shift budget toward the channel with the lowest cost per booked job.</li>
        <li>Keep the marketplace as a backup for slow weeks if it still pays for itself.</li>
      </ol>
    </GuidePage>
  );
}
