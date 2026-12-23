import Link from "next/link";
import GuidePage, { guideMetadata, type GuideMeta } from "@/components/GuidePage";

const guide: GuideMeta = {
  path: "/hire-right-seo-agency",
  type: "Article",
  title: "Red Flags When Hiring a Marketing Agency | BizBox Story",
  description:
    "Ten warning signs contractors should watch for when hiring a marketing or SEO agency, plus the questions to ask on the first call.",
  eyebrow: "Contractor Guide",
  h1: "Red Flags When Hiring a Marketing Agency for a Home Service Business",
  answer:
    "Warning signs include guaranteed #1 rankings, ad accounts held in the agency's name, reports that show clicks but not booked jobs, and contracts that are hard to exit. A good agency works inside accounts you own, names the person running your work, and shows results you can check yourself.",
  crumb: "Red Flags When Hiring an Agency",
  parent: { name: "Home Services Marketing", path: "/industries/home-services-marketing" },
  datePublished: "2026-12-23",
  faqs: [
    {
      q: "What should a contractor ask before hiring a marketing agency?",
      a: "Ask who will manage your account, whose name the accounts are in, how booked jobs will be reported, what the minimum contract and notice period are, and whether you can speak to a current client.",
    },
    {
      q: "Can an SEO agency guarantee #1 rankings?",
      a: "No. Google decides rankings and changes them often, so nobody outside Google can guarantee a position. Treat a guarantee as a reason to walk away.",
    },
    {
      q: "If I leave my marketing agency, do I keep my Google Business Profile and ad accounts?",
      a: "You should, but only if they were set up in your business's name. Before you sign, confirm that you are the primary owner of your Google Business Profile and have admin access to your ad accounts and website.",
    },
  ],
  ctaHeading: "Put Us Through the Same Questions",
  ctaText: "Bring this list to a free 30-minute call and ask us every question on it.",
  related: [
    { name: "Agency vs In-House vs Angi", href: "/agency-vs-in-house-vs-angi" },
    { name: "Cost per Booked Job Guide", href: "/cost-per-booked-job" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Home Services Marketing", href: "/industries/home-services-marketing" },
  ],
};

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <h2>10 Red Flags</h2>
      <ol>
        <li><strong>Guaranteed #1 rankings.</strong> Nobody outside Google controls them.</li>
        <li><strong>Ads run in the agency&apos;s account.</strong> If you leave, your history stays behind.</li>
        <li><strong>Reports show clicks, not booked jobs.</strong> Clicks don&apos;t pay your crew.</li>
        <li><strong>Long contracts with heavy exit fees.</strong> Good work shouldn&apos;t need a lock-in.</li>
        <li><strong>No named contact.</strong> You should know who is running your account.</li>
        <li><strong>Vague &quot;secret&quot; methods.</strong> Ask what they did last month. A real answer is specific.</li>
        <li><strong>Ad spend and fees bundled together.</strong> You can&apos;t judge either one.</li>
        <li><strong>No case studies with real numbers.</strong> Ask for starting points and dates, not only percentages.</li>
        <li><strong>Cheap backlinks in bulk.</strong> Spammy links can hurt your rankings.</li>
        <li><strong>No questions about your job value or capacity.</strong> They can&apos;t plan a budget without them.</li>
      </ol>

      <h2>Questions to Ask on the First Call</h2>
      <ul>
        <li>Who will manage my account day to day?</li>
        <li>Whose name are the website, Google Business Profile, and ad accounts in?</li>
        <li>How will you report booked jobs?</li>
        <li>What is the minimum contract, and how much notice do I give?</li>
        <li>Can I speak to a current client?</li>
      </ul>

      <h2>What a Good Monthly Report Includes</h2>
      <ul>
        <li>Spend, leads, and booked jobs for each channel</li>
        <li><Link href="/cost-per-booked-job">Cost per booked job</Link></li>
        <li>Ranking and Google Maps changes</li>
        <li>What was done this month and the plan for the next one</li>
      </ul>
    </GuidePage>
  );
}
