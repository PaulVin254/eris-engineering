import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PrivateInquirySection from "@/components/PrivateInquirySection";
import { JsonLd } from "@/components/JsonLd";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "How It Works — 3 Ways to Build & 5-Stage Milestones",
  description:
    "Build in Kenya with clear upfront costs and weekly site videos. Choose Plans & BOQ, Independent Site Supervision (5%), or a Full Fixed-Price Build.",
  alternates: {
    canonical: "/process/",
  },
  openGraph: {
    title: "How It Works | Eris Engineering",
    description:
      "Choose Plans & BOQ, Independent Site Supervision, or Full Fixed-Price Construction across 5 verified milestones.",
    url: "/process/",
    type: "website",
    images: [
      {
        url: "/teak-courtyard.jpg",
        width: 1200,
        height: 630,
        alt: "Eris Engineering five-stage residential construction process",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "How It Works | Eris Engineering",
    description:
      "Clear upfront costs, milestone payments, and weekly site videos for building in Kenya.",
    images: ["/teak-courtyard.jpg"],
  },
};

const ENGAGEMENT_PATHS = [
  {
    code: "Path 01",
    title: "Plans & Real Cost Breakdown (BOQ)",
    bestFor: "Best if you are starting from bare land or planning your budget",
    summary:
      "We visit your plot, test the soil, design your house, prepare stamped structural drawings for county approval, and give you an exact item-by-item cost sheet (BOQ) before you dig.",
    cta: "Book a Free Review for Drawings & BOQ",
  },
  {
    code: "Path 02",
    title: "Independent Site Supervision (5% of Net Build)",
    bestFor: "Best if you already have a trusted local fundi or contractor",
    summary:
      "You hire your own crew and buy your own hardware directly. Our engineers step onto site at the 5 structural hold points, check steel and concrete against drawings, and send photo PASS/HOLD reports before you pay labor.",
    cta: "See How This Worked in Vihiga",
    href: "/projects/vihiga-residence/",
  },
  {
    code: "Path 03",
    title: "Full Fixed-Price Build",
    bestFor: "Best if you want one accountable team from start to keys",
    summary:
      "We handle everything—soil study, drawings, materials, labour, and weekly Friday site videos—under one locked total contract price split across 5 verified milestones.",
    cta: "Book a Free Review for Full Build",
  },
];

const STAGES = [
  {
    number: "01",
    title: "Site Visit & Soil Check",
    description:
      "Before drawing a single foundation line, we inspect your plot boundaries, slope, drainage, and dig trial pits to verify the ground strength—so you never overpay for oversized foundations or suffer cracks later.",
    deliverable: "Site Feasibility & Soil Report",
  },
  {
    number: "02",
    title: "House Design & Exact Cost Sheet (BOQ)",
    description:
      "We design your layout around your family's needs and produce stamped structural drawings plus an itemized Bill of Quantities listing every bag of cement, steel bar, and finish cost upfront.",
    deliverable: "Stamped Drawings & Itemized BOQ",
  },
  {
    number: "03",
    title: "County Approvals & Locked Build Schedule",
    description:
      "We support county plan approvals and lock your construction schedule into 5 clear payment milestones—so you know exact costs and timelines before a shovel touches the soil.",
    deliverable: "Approved Plans & 5-Milestone Schedule",
  },
  {
    number: "04",
    title: "Milestone Inspections & Friday Site Videos",
    description:
      "Construction moves through 5 structural checkpoints (Setting-Out, Slab, Walls & Ring Beam, Roof, and Plumbing/Handover). Every Friday you receive filmed walkthroughs, and you only pay for the next stage after our engineer signs off.",
    deliverable: "Weekly Videos & Written PASS/HOLD Reports",
  },
  {
    number: "05",
    title: "Testing, Snag List & Handover",
    description:
      "We pressure-test plumbing, verify solar and electrical loads, fix every finishing snag, and hand over your keys along with as-built drawings and structural warranty.",
    deliverable: "Keys, As-Built Drawings & Warranty",
  },
];

const FAQS = [
  {
    question: "How do you protect me if cement or steel prices jump mid-build?",
    answer:
      "For Full Fixed-Price Builds, once we sign the itemized Bill of Quantities and contract, structural material quantities and supplier prices are locked—so normal market fluctuations are not passed onto you as surprise top-up calls.",
  },
  {
    question: "How do payments work if I live abroad?",
    answer:
      "You never send a big lump sum upfront. Payments are split into 5 verified construction stages: Substructure, Ground Slab, Walls & Ring Beam, Roof & Services, and Final Finishes. You only release stage funds after receiving filmed proof and our engineer's sign-off.",
  },
  {
    question: "What if I already have my own fundi or contractor?",
    answer:
      "You can hire Eris strictly as your Independent Engineer of Record (5% of net main building works). You keep full control over buying hardware and paying your crew, while we audit all 5 critical stages before concrete or roofing hides mistakes.",
  },
  {
    question: "Can you review house plans or a contractor's BOQ I already have?",
    answer:
      "Yes. Bring your existing drawings or BOQ to a free 20-minute project review, or order a full written Engineering & BOQ Audit to catch inflated quantities, missing items, or unsafe rebar sizing before you start.",
  },
  {
    question: "Do you work outside Nairobi?",
    answer:
      "Yes. Our engineers actively design, supervise, and build across Nairobi, Kiambu, Nakuru, Vihiga, Kisumu, and wider Central and Western Kenya.",
  },
];

export default function ProcessPage() {
  const processSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://eris.co.ke/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Approach",
            item: "https://eris.co.ke/process/",
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#121413] selection:bg-[#1B3B2B] selection:text-[#FAFAFA] overflow-x-hidden">
      <JsonLd data={processSchema} />
      <Header />

      <main className="pt-28 md:pt-36">
        {/* Header */}
        <section className="pb-16 md:pb-20">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] leading-[1.06] text-[#121413]">
                A clear, honest way to build from anywhere.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#525855] font-light leading-relaxed max-w-2xl">
                Whether you are starting from bare land, holding existing
                drawings, or already have a trusted local fundi—pick the level
                of engineering protection your build needs.
              </p>
              <div className="mt-7">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1B3B2B] text-[#FAFAFA] hover:bg-[#142C20] px-6 py-3.5 text-sm font-medium transition-colors"
                >
                  <span>Book a Free 20-Min Project Review</span>
                  <ArrowUpRight size={15} weight="regular" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Ways to Work With Eris */}
        <section className="pb-20 bg-[#FAFAFA]">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {ENGAGEMENT_PATHS.map((path) => (
                <div
                  key={path.code}
                  className="bg-white border border-[#E2E5E2] rounded-xl p-7 sm:p-8 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-3">
                    <div className="font-mono text-xs uppercase tracking-wider text-[#1B3B2B]">
                      {path.code}
                    </div>
                    <h2 className="text-xl sm:text-2xl font-normal tracking-tight text-[#121413]">
                      {path.title}
                    </h2>
                    <p className="text-xs font-medium text-[#1B3B2B]">
                      {path.bestFor}
                    </p>
                    <p className="text-sm text-[#525855] font-light leading-relaxed">
                      {path.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E2E5E2]">
                    <Link
                      href={path.href ?? "/contact"}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B3B2B] hover:text-[#142C20] transition-colors"
                    >
                      <span>{path.cta}</span>
                      <ArrowUpRight size={15} weight="regular" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5-Stage Chronological Sequence */}
        <section className="py-20 bg-white border-y border-[#E2E5E2]">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="space-y-6">
              {STAGES.map((stage) => (
                <div
                  key={stage.number}
                  className="bg-[#FAFAFA] border border-[#E2E5E2] rounded-xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
                >
                  <div className="lg:col-span-2">
                    <span className="font-mono text-2xl sm:text-3xl font-normal text-[#1B3B2B]">
                      {stage.number}
                    </span>
                  </div>

                  <div className="lg:col-span-6 space-y-3">
                    <h2 className="text-2xl font-normal tracking-tight text-[#121413]">
                      {stage.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#525855] font-light leading-relaxed">
                      {stage.description}
                    </p>
                  </div>

                  <div className="lg:col-span-4 lg:text-right">
                    <div className="text-xs uppercase tracking-wider text-[#525855]">
                      Primary Deliverable
                    </div>
                    <div className="mt-1 text-sm font-medium text-[#121413]">
                      {stage.deliverable}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="py-24 bg-[#FAFAFA]">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="max-w-3xl">
              <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.025em] text-[#121413] mb-10">
                Frequently asked questions.
              </h2>

              <Accordion
                type="single"
                collapsible
                className="w-full border-t border-[#E2E5E2]"
              >
                {FAQS.map((faq, idx) => (
                  <AccordionItem
                    key={faq.question}
                    value={`faq-${idx}`}
                    className="border-b border-[#E2E5E2]"
                  >
                    <AccordionTrigger className="py-6 text-left text-base sm:text-lg font-medium text-[#121413] hover:text-[#1B3B2B] hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="pb-6 text-sm sm:text-base text-[#525855] font-light leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>

              <div className="mt-10 pt-8 border-t border-[#E2E5E2] flex flex-wrap items-center gap-6 text-sm">
                <Link
                  href="/boq-audit"
                  className="inline-flex items-center gap-1.5 font-medium text-[#1B3B2B] hover:text-[#142C20] transition-colors"
                >
                  <span>Request a BOQ Audit</span>
                  <ArrowUpRight size={15} weight="regular" />
                </Link>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 font-medium text-[#1B3B2B] hover:text-[#142C20] transition-colors"
                >
                  <span>Read the Construction Journal</span>
                  <ArrowUpRight size={15} weight="regular" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <PrivateInquirySection />
      </main>

      <Footer />
    </div>
  );
}
