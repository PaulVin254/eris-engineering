import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SelectedResidences from "@/components/SelectedResidences";
import SignatureSeriesSection from "@/components/SignatureSeriesSection";
import PrivateInquirySection from "@/components/PrivateInquirySection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Real Builds, Case Studies & Construction Costs",
  description:
    "See how Eris Engineering protects homeowners in Kenya—from a KES 2.86M supervised parents' bungalow in Vihiga to full fixed-price builds.",
  alternates: {
    canonical: "/projects/",
  },
  openGraph: {
    title: "Real Builds & Case Studies | Eris Engineering",
    description:
      "Real builds and site progressions across Kenya, backed by itemized Bills of Quantities and weekly engineer sign-offs.",
    url: "/projects/",
    type: "website",
    images: [
      {
        url: "/bronze-aerial.jpg",
        width: 1200,
        height: 630,
        alt: "Selected residential projects by Eris Engineering in Kenya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Real Builds & Case Studies | Eris Engineering",
    description:
      "Real residential builds and engineering supervision case studies across Kenya.",
    images: ["/bronze-aerial.jpg"],
  },
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#121413] selection:bg-[#1B3B2B] selection:text-[#FAFAFA] overflow-x-hidden">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://eris.co.ke/" },
            { "@type": "ListItem", position: 2, name: "Projects", item: "https://eris.co.ke/projects/" },
          ],
        }}
      />
      <Header />

      <main className="pt-28 md:pt-36">
        {/* Calm Editorial Header */}
        <section className="pb-16 bg-[#FAFAFA]">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] leading-[1.06] text-[#121413]">
                Real builds, real budgets, and proven designs.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#525855] font-light leading-relaxed max-w-2xl">
                Every project follows the same standard: an exact item-by-item
                cost breakdown (BOQ) before you dig, engineer inspections before
                every concrete pour, and weekly filmed site updates.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5 text-sm">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1B3B2B] text-[#FAFAFA] hover:bg-[#142C20] px-5 py-3 text-sm font-medium transition-colors"
                >
                  <span>Book a Free Project Review</span>
                  <ArrowUpRight size={15} weight="regular" />
                </Link>
                <Link
                  href="/concepts"
                  className="inline-flex items-center gap-1.5 font-medium text-[#1B3B2B] hover:text-[#142C20] transition-colors"
                >
                  <span>Browse House Designs</span>
                  <ArrowUpRight size={15} weight="regular" />
                </Link>
                <Link
                  href="/calculator"
                  className="inline-flex items-center gap-1.5 font-medium text-[#1B3B2B] hover:text-[#142C20] transition-colors"
                >
                  <span>Estimate Your Build Cost</span>
                  <ArrowUpRight size={15} weight="regular" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <SelectedResidences />
        <SignatureSeriesSection />
        <PrivateInquirySection />
      </main>

      <Footer />
    </div>
  );
}
