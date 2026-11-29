import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PrivateInquirySection from "@/components/PrivateInquirySection";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Our Engineers & Leadership",
  description:
    "Meet the licensed civil and structural engineers behind Eris Engineering Ltd—protecting Kenyan and diaspora homeowners with honest BOQs and verified builds.",
  alternates: {
    canonical: "/about/",
  },
  openGraph: {
    title: "Our Engineers | Eris Engineering",
    description:
      "Licensed structural engineers helping families build across Kenya with clear upfront costs and weekly site video proof.",
    url: "/about/",
    type: "website",
    images: [
      {
        url: "/paul-wakoli.jpg",
        width: 1200,
        height: 630,
        alt: "Eng. Paul Wakoli, Founding Principal at Eris Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Engineers | Eris Engineering",
    description:
      "Meet the licensed structural engineers protecting family builds across Kenya.",
    images: ["/paul-wakoli.jpg"],
  },
};

const TENETS = [
  {
    index: "01",
    title: "Real Costs Upfront",
    description:
      "Every beam, bag of cement, steel bar, and finish is priced inside a clear Bill of Quantities before digging begins—no guesswork estimates.",
  },
  {
    index: "02",
    title: "Licensed Engineers on Your Site",
    description:
      "Your build is checked directly by our founding civil and structural engineers—never left to unverified middlemen.",
  },
  {
    index: "03",
    title: "Weekly Video & Written Proof",
    description:
      "Weekly filmed walkthroughs, delivery receipts, and written PASS/HOLD milestone reports mean you always know what is happening on site.",
  },
];

const PARTNERS = [
  {
    name: "Eng. Paul Wakoli",
    role: "Founding Principal and Civil Engineer",
    photo: "/engineer-paul-headshot.png",
  },
  {
    name: "Eng. Brian Kibet",
    role: "Co-Founder and Structural Engineer",
    photo: "/engineer-kibet-photo.png",
  },
  {
    name: "Eng. Annelise Nyanga",
    role: "Co-Founder and Project Engineer",
    photo: "/engineer-annelise-photo.png",
  },
  {
    name: "Peter Macharia",
    role: "Co-Founder and Project Finance",
    photo: "/peter-photo.png",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#121413] selection:bg-[#1B3B2B] selection:text-[#FAFAFA] overflow-x-hidden">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://eris.co.ke/" },
            { "@type": "ListItem", position: 2, name: "The Practice", item: "https://eris.co.ke/about/" },
          ],
        }}
      />
      <Header />

      <main className="pt-28 md:pt-36">
        {/* Practice Header */}
        <section className="pb-16 md:pb-20">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] leading-[1.06] text-[#121413]">
                Meet the structural engineers behind every site.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#525855] font-light leading-relaxed max-w-2xl">
                Eris Engineering Ltd was founded in Kenya to stop families at
                home and abroad from losing hard-earned savings to inflated
                quotes, unsupervised fundis, and stalled sites.
              </p>
            </div>
          </div>
        </section>

        {/* Founding Narrative */}
        <section className="py-20 md:py-28 bg-white border-y border-[#E2E5E2]">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <div className="aspect-[4/5] rounded-xl overflow-hidden bg-[#F1F2F0] max-w-md">
                  <img
                    src="/paul-wakoli.jpg"
                    alt="Eng. Paul Wakoli, Founding Principal at Eris Engineering"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6 max-w-2xl">
                <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.025em] leading-[1.12] text-[#121413]">
                  Replacing blind trust with verifiable proof on site.
                </h2>

                <p className="text-base sm:text-lg text-[#525855] font-light leading-relaxed">
                  Too many Kenyans building from abroad—or while working full
                  time in Nairobi—end up paying twice for the same house. Vague
                  estimates, unchecked fundis, and unverified cash requests turn
                  family dreams into stressful, half-built structures.
                </p>

                <p className="text-base sm:text-lg text-[#525855] font-light leading-relaxed">
                  After watching close family lose money to unmonitored builds,
                  our founding partners built Eris Engineering around one
                  rule: you should never have to guess where your money went or
                  whether the concrete was mixed properly.
                </p>

                <p className="text-base sm:text-lg text-[#121413] font-normal leading-relaxed">
                  Every project is backed by real engineering calculations,
                  milestone-based payments, and weekly site videos filmed by our
                  own engineers.
                </p>

                <div className="pt-4 border-t border-[#E2E5E2]">
                  <div className="text-base font-medium text-[#121413]">
                    Eng. Paul Wakoli
                  </div>
                  <div className="text-sm text-[#525855]">
                    Founding Principal, Eris Engineering Ltd
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Three Studio Tenets */}
        <section className="py-20 md:py-28 bg-[#FAFAFA]">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="max-w-2xl mb-14">
              <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.025em] text-[#121413]">
                Operating principles.
              </h2>
              <p className="mt-4 text-base text-[#525855] font-light leading-relaxed">
                Three structural commitments that govern every residential and
                commercial commission we undertake.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TENETS.map((tenet) => (
                <div
                  key={tenet.index}
                  className="bg-[#F1F2F0] rounded-xl p-8 space-y-4"
                >
                  <div className="font-mono text-xs text-[#1B3B2B]">
                    {tenet.index}
                  </div>
                  <h3 className="text-xl font-medium tracking-tight text-[#121413]">
                    {tenet.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#525855] font-light leading-relaxed">
                    {tenet.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founding Partners Grid */}
        <section className="py-20 md:py-28 bg-white border-t border-[#E2E5E2]">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="max-w-2xl mb-14">
              <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.025em] text-[#121413]">
                Leadership and engineering team.
              </h2>
              <p className="mt-4 text-base text-[#525855] font-light leading-relaxed">
                Multidisciplinary civil engineers and financial governance
                principals overseeing every active site.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {PARTNERS.map((member) => (
                <div key={member.name} className="group">
                  <div className="aspect-[3/4] rounded-xl overflow-hidden bg-[#F1F2F0] border border-[#E2E5E2] mb-4">
                    <img
                      src={member.photo}
                      alt={member.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </div>
                  <h3 className="text-lg font-medium tracking-tight text-[#121413]">
                    {member.name}
                  </h3>
                  <p className="text-sm text-[#525855] mt-1">{member.role}</p>
                </div>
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
