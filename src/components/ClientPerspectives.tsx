"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

/**
 * Editable client perspectives. Replace with verified client quotes as needed.
 */
export const CLIENT_PERSPECTIVES = [
  {
    id: "western-kenya",
    clientName: "Maryanne K.",
    role: "Specialist Clinician, Manchester to Vihiga",
    quote:
      "Every concrete pour and curing stage was filmed by our supervising engineer before we released a single shilling for the next milestone.",
  },
  {
    id: "kiambu-county",
    clientName: "David and Joyce M.",
    role: "Software Architect, Seattle to Kiambu",
    quote:
      "Locking one itemized cost breakdown upfront meant cement and steel price jumps never became surprise top-up calls. The house matched the drawings.",
  },
  {
    id: "nakuru-county",
    clientName: "Patrick O.",
    role: "Operations Director, Dubai to Nakuru",
    quote:
      "From soil testing to roof waterproofing, every check was documented clearly. You deal directly with the licensed engineers building your home—not middlemen.",
  },
];

const ClientPerspectives = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const active = CLIENT_PERSPECTIVES[activeIndex];

  const reveal = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section className="py-24 md:py-32 bg-[#F1F2F0] border-y border-[#E2E5E2]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <motion.div {...reveal} className="max-w-4xl">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#1B3B2B] mb-6">
            What Homeowners Say
          </p>

          <blockquote className="text-2xl sm:text-3xl md:text-4xl font-normal tracking-[-0.02em] leading-[1.25] text-[#121413]">
            &ldquo;{active.quote}&rdquo;
          </blockquote>

          <div className="mt-8 text-sm text-[#525855]">
            <span className="font-medium text-[#121413]">
              {active.clientName}
            </span>
            <span>, {active.role}</span>
          </div>

          {/* Minimal Tab Controls */}
          <div className="mt-10 flex flex-wrap gap-2.5">
            {CLIENT_PERSPECTIVES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "rounded-lg px-4 py-2 text-xs font-medium transition-colors border",
                  activeIndex === idx
                    ? "bg-[#1B3B2B] text-[#FAFAFA] border-[#1B3B2B]"
                    : "bg-white text-[#525855] border-[#E2E5E2] hover:text-[#121413]"
                )}
              >
                {item.clientName}
              </button>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-[#E2E5E2] flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1B3B2B] text-[#FAFAFA] hover:bg-[#142C20] px-5 py-3 text-sm font-medium transition-colors"
            >
              <span>Book a Free Project Review</span>
              <ArrowUpRight size={15} weight="regular" />
            </Link>
            <Link
              href="/projects/vihiga-residence/"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1B3B2B] hover:text-[#142C20] transition-colors"
            >
              <span>See the Vihiga KES 2.86M Case Study</span>
              <ArrowUpRight size={15} weight="regular" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ClientPerspectives;
