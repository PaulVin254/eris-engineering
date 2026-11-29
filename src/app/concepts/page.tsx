import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PrivateInquirySection from "@/components/PrivateInquirySection";
import { JsonLd } from "@/components/JsonLd";
import { SIGNATURE_RESIDENCES } from "@/data/signatureResidences";

export const metadata: Metadata = {
  title: "Ready-to-Build House Designs & Cost Ranges",
  description:
    "Five pre-engineered house designs built for Kenyan plots and soils—complete with structural drawings and realistic build cost estimates upfront.",
  alternates: {
    canonical: "/concepts/",
  },
  openGraph: {
    title: "Ready-to-Build House Designs | Eris Engineering",
    description:
      "Five pre-engineered house designs for Kenya with complete structural drawings and itemized cost breakdowns.",
    url: "/concepts/",
    type: "website",
    images: [
      {
        url: "/teak-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Eris Engineering ready-to-build house designs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ready-to-Build House Designs | Eris Engineering",
    description:
      "Five pre-engineered house designs built for Kenyan plots and soils.",
    images: ["/teak-hero.jpg"],
  },
};

export default function ConceptsPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#121413] selection:bg-[#1B3B2B] selection:text-[#FAFAFA] overflow-x-hidden">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://eris.co.ke/" },
            { "@type": "ListItem", position: 2, name: "Signature Series", item: "https://eris.co.ke/concepts/" },
          ],
        }}
      />
      <Header />

      <main className="pt-28 md:pt-36">
        {/* Stacked Editorial Header */}
        <section className="pb-16">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] leading-[1.06] text-[#121413]">
                Ready-to-build house designs.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#525855] font-light leading-relaxed max-w-2xl">
                Pick one of our 5 proven designs to adapt for your plot—each
                comes with full structural drawings and an upfront build cost
                estimate so you know what it takes before you start.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1B3B2B] text-[#FAFAFA] hover:bg-[#142C20] px-5 py-3 text-sm font-medium transition-colors"
                >
                  <span>Adapt a Design for Your Plot</span>
                  <ArrowUpRight size={15} weight="regular" />
                </Link>
                <Link
                  href="/projects/vihiga-residence/"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B3B2B] hover:text-[#142C20] transition-colors"
                >
                  <span>Looking for a KES 2.5M–3.5M bungalow? See Vihiga</span>
                  <ArrowUpRight size={15} weight="regular" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2-Column Architectural Plate Grid */}
        <section className="pb-12">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {SIGNATURE_RESIDENCES.map((residence) => (
                <article
                  key={residence.slug}
                  className="bg-white border border-[#E2E5E2] rounded-xl overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    <Link
                      href={`/projects/${residence.slug}`}
                      className="block aspect-[16/10] bg-[#F1F2F0] overflow-hidden"
                    >
                      <img
                        src={residence.heroImage}
                        alt={residence.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                      />
                    </Link>

                    <div className="p-7 sm:p-8">
                      <div className="flex items-baseline justify-between gap-4">
                        <h2 className="text-2xl font-normal tracking-tight text-[#121413]">
                          {residence.title}
                        </h2>
                        <span className="font-mono text-xs text-[#525855] shrink-0">
                          {residence.areaSqm}
                        </span>
                      </div>

                      <p className="mt-1 text-xs uppercase tracking-wider text-[#1B3B2B] font-medium">
                        {residence.subtitle}, {residence.bedrooms} Bedrooms
                      </p>

                      <p className="mt-4 text-sm sm:text-base text-[#525855] font-light leading-relaxed">
                        {residence.architecturalThesis}
                      </p>
                    </div>
                  </div>

                  <div className="px-7 sm:px-8 pb-7 pt-4 border-t border-[#E2E5E2] flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-[#525855]">
                      {residence.estimateRange}
                    </span>

                    <Link
                      href={`/projects/${residence.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#1B3B2B] hover:text-[#142C20] transition-colors"
                    >
                      <span>See Floor Plan &amp; Cost</span>
                      <ArrowUpRight size={15} weight="regular" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <PrivateInquirySection />
      </main>

      <Footer />
    </div>
  );
}
