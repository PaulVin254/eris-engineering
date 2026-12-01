import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { TrackedLink } from "@/components/TrackedLink";

const WHATSAPP_URL =
  "https://wa.me/254717297022?text=Hello%20Eris%20Engineering%2C%20I%20would%20like%20to%20book%20a%20free%2020-minute%20project%20review%20for%20my%20build%20in%20Kenya.";

const PrivateInquirySection = () => {
  return (
    <section className="py-24 md:py-28 bg-[#FAFAFA]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="bg-white border border-[#E2E5E2] rounded-xl p-8 sm:p-12 md:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.025em] leading-[1.1] text-[#121413]">
              Not sure where to start? Talk to an engineer first.
            </h2>
            <p className="mt-4 text-base md:text-lg text-[#525855] font-light leading-relaxed">
              Book a free 20-minute project review to check your plot, drawings,
              or contractor quote—and leave with clear costs and next steps,
              whether you need Plans &amp; BOQ, Site Supervision, or a Full Build.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1B3B2B] text-[#FAFAFA] hover:bg-[#142C20] px-6 py-3.5 text-sm font-medium transition-colors"
            >
              <span>Book a Free Project Review</span>
              <ArrowUpRight size={15} weight="regular" />
            </Link>

            <TrackedLink
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              eventName="whatsapp_click"
              eventParams={{ link_location: "private_inquiry_cta" }}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E2E5E2] bg-white hover:border-[#121413] text-[#121413] px-6 py-3.5 text-sm font-medium transition-colors"
            >
              <span>Chat on WhatsApp</span>
              <ArrowUpRight size={15} weight="light" />
            </TrackedLink>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivateInquirySection;
