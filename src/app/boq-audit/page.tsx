import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BOQAuditContent } from "@/components/BOQAuditContent";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "BOQ Audit — Check Your Contractor's Quote Before You Build",
  description:
    "Have a licensed structural engineer check your contractor's Bill of Quantities (BOQ) for padded steel, missing costs, and low tile/plumbing allowances before you pay.",
  alternates: {
    canonical: "/boq-audit/",
  },
  openGraph: {
    title: "BOQ Audit — Check Your Contractor's Quote | Eris Engineering",
    description:
      "Spot padded quantities, missing structural items, and unrealistic allowances in your Bill of Quantities before laying a single stone.",
    url: "/boq-audit/",
    type: "website",
    images: [
      {
        url: "/bronze-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Eris Engineering BOQ Audit and cost review",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BOQ Audit — Check Your Contractor's Quote | Eris Engineering",
    description:
      "Spot padded quantities and missing costs in your contractor's BOQ before you start building in Kenya.",
    images: ["/bronze-hero.jpg"],
  },
};

export default function BOQAuditPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#121413] selection:bg-[#1B3B2B] selection:text-[#FAFAFA] overflow-x-hidden">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://eris.co.ke/" },
            { "@type": "ListItem", position: 2, name: "BOQ Audit", item: "https://eris.co.ke/boq-audit/" },
          ],
        }}
      />
      <Header />
      <BOQAuditContent />
      <Footer />
    </div>
  );
}
