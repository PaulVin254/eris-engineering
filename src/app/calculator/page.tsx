import type { Metadata } from "next";
import Header from "@/components/Header";
import { CalculatorClient } from "@/components/CalculatorClient";

export const metadata: Metadata = {
  title: "Instant Build Cost Estimator (Kenya)",
  description:
    "Get an instant ballpark cost breakdown for building your home in Kenya—covering substructure, superstructure, roofing, finishes, and labor.",
  alternates: {
    canonical: "/calculator/",
  },
  openGraph: {
    title: "Instant Build Cost Estimator | Eris Engineering",
    description:
      "Instant cost breakdown for residential building projects in Kenya, covering materials, labor, and construction stages.",
    url: "/calculator/",
    type: "website",
    images: [
      {
        url: "/cedar-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Eris Engineering residential cost calculator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Instant Build Cost Estimator | Eris Engineering",
    description:
      "Instant ballpark cost breakdown for residential building projects in Kenya.",
    images: ["/cedar-hero.jpg"],
  },
};

export default function CalculatorPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#121413] selection:bg-[#1B3B2B] selection:text-[#FAFAFA] flex flex-col">
      <Header />
      <CalculatorClient />
    </div>
  );
}
