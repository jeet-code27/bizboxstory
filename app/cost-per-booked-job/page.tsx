import Link from "next/link";
import GuidePage, { guideMetadata, type GuideMeta } from "@/components/GuidePage";

const guide: GuideMeta = {
  path: "/cost-per-booked-job",
  type: "Article",
  title: "Cost per Booked Job: A Contractor's Guide | BizBox Story",
  description:
    "What cost per booked job means, how to calculate it, and how to track calls and forms into ServiceTitan, Housecall Pro, or Jobber.",
  eyebrow: "Contractor Guide",
  h1: "Cost per Booked Job: How Contractors Measure Marketing That Works",
  answer:
    "Cost per booked job is total marketing spend divided by the number of jobs actually scheduled from it. Contractors track it by tagging every call and form with its source, then matching those leads to jobs in a CRM such as ServiceTitan, Housecall Pro, or Jobber.",
  crumb: "Cost per Booked Job",
  parent: { name: "Home Services Marketing", path: "/industries/home-services-marketing" },
  datePublished: "2026-12-23",
  faqs: [
    {
      q: "What's the difference between cost per lead and cost per booked job?",
      a: "Cost per lead counts every enquiry. Cost per booked job counts only enquiries that turn into scheduled work, so it shows the real return on marketing spend.",
    },
    {
      q: "Why am I getting leads from Google Ads but few booked jobs?",
      a: "The usual causes are missed calls, slow replies to web forms, ads showing outside your service area, searches from people who want DIY help or a job, and estimates nobody follows up on. Tracking each lead to a booked or not-booked outcome shows which one is costing you.",
    },
    {
      q: "What is a good cost per booked job?",
      a: "It depends on your trade and average job value, so there is no single number. Compare cost per booked job with the gross profit on an average job: if the job still leaves a healthy margin after marketing cost, the channel is working.",
    },
  ],
  ctaHeading: "Want to See Your Real Cost per Booked Job?",
  ctaText: "Book a free 30-minute call and we'll look at how your leads are tracked today and where they leak.",
  related: [
    { name: "Home Services Marketing", href: "/industries/home-services-marketing" },
    { name: "Agency vs In-House vs Angi", href: "/agency-vs-in-house-vs-angi" },
    { name: "Google Maps 3-Pack Guide", href: "/google-maps-ranking-contractors" },
    { name: "Red Flags When Hiring an Agency", href: "/hire-right-seo-agency" },
  ],
};

export const metadata = guideMetadata(guide);

export default function Page() {
  return (
    <GuidePage guide={guide}>
      <h2>Why Cost per Lead Misleads</h2>
      <p>
        A cheap lead that never books costs more than an expensive lead that does. Many leads are spam, out of area, price
        shoppers, or existing customers. Measuring booked jobs shows which channels actually fill your schedule.
      </p>

      <h2>The Formula</h2>
      <p><strong>Cost per booked job = total marketing spend ÷ jobs booked</strong></p>
      <p>Here is an example with made-up numbers:</p>
      <GuideExample />
      <p>
        The cost per lead looks great at $50, but each booked job really cost $200. Whether that&apos;s good depends on
        the profit in the job, not on the lead price.
      </p>

      <h2>How to Track It, Step by Step</h2>
      <ol>
        <li>Give each marketing channel its own tracking number in a tool such as CallRail.</li>
        <li>Add hidden source fields to every website form.</li>
        <li>Connect call tracking to your CRM so each call creates or updates a customer record.</li>
        <li>Mark each lead as booked or not booked in the CRM.</li>
        <li>Each month, pull booked jobs by source and divide spend by booked jobs.</li>
      </ol>
      <p>
        If you record calls, tell callers first. Some states, including Massachusetts and New Hampshire, have strict consent rules.
      </p>

      <h2>Connecting to ServiceTitan</h2>
      <p>
        Send call data and source from your call tracking tool into ServiceTitan, and make sure the campaign field is filled
        on every job. If office staff skip that field, reports can&apos;t show bookings by channel.
      </p>

      <h2>Connecting to Housecall Pro and Jobber</h2>
      <p>
        Use a native integration where your plan offers one, or a connector such as Zapier. Map the lead source to the
        customer&apos;s lead source field so each new job carries its channel.
      </p>

      <h2>Five Places Leads Leak</h2>
      <ul>
        <li>Missed calls, especially after hours</li>
        <li>Slow replies to web forms</li>
        <li>No follow-up on open estimates</li>
        <li>Ads running outside your service area</li>
        <li>Landing pages with no clear phone number</li>
      </ul>
      <p>
        Fixing one leak often lowers cost per booked job more than buying extra leads. If you need more of the right leads too, see our{" "}
        <Link href="/industries/home-services-marketing">home services marketing</Link>.
      </p>
    </GuidePage>
  );
}

function GuideExample() {
  return (
    <ul>
      <li>Google Ads spend: $4,000</li>
      <li>Leads: 80, so cost per lead is $50</li>
      <li>Booked jobs: 20, so cost per booked job is $200</li>
    </ul>
  );
}
