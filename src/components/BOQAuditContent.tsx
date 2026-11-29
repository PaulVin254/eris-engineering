"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle,
  MagnifyingGlass,
  Scales,
  ShieldCheck,
  WarningCircle,
} from "@phosphor-icons/react";
import PrivateInquirySection from "@/components/PrivateInquirySection";

const LEAK_ITEMS = [
  { label: "Low tile & sanitary allowances adjusted upward later", value: "+KES 1.6M" },
  { label: "Untracked cement, sand & steel top-ups", value: "+KES 920K" },
  { label: '"Site logistics" & casual labor extras', value: "+KES 680K" },
  { label: "Idle weeks waiting on contractor attendance", value: "+KES 1.1M" },
  { label: "Informal verbal changes on site", value: "+KES 500K" },
];

const THREE_TRAPS = [
  {
    index: "01",
    title: "Oversized Steel Quantities",
    desc: "Specifying thicker bars or extra tonnage where lighter reinforcement meets engineering code—driving up your hardware bill unnecessarily.",
  },
  {
    index: "02",
    title: "Inflated Excavation & Carting",
    desc: "Billing for 100 lorry trips of soil removal or deep foundation trenching when your actual ground hits solid bearing soil far earlier.",
  },
  {
    index: "03",
    title: "The Low Allowance Trap (PC Sums)",
    desc: "Putting unrealistically cheap tile, kitchen, or bathroom figures into the initial quote to look affordable—then charging the real price mid-build.",
  },
];

const RED_FLAGS = [
  "Are your material lists suspiciously rounded (e.g., exactly 200 bags of cement or 100 bars)?",
  "Is your steel reinforcement over-specified compared to your structural drawings?",
  "Is there a vague 'Miscellaneous' or 'Contingency' line higher than 3%?",
  "Are transport and site logistics lumped together instead of broken down clearly?",
];

export function BOQAuditContent() {
  const prefersReducedMotion = useReducedMotion();
  const reveal = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-60px" },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <main className="pt-28 md:pt-36">
      {/* 1. Calm Architectural Hero */}
      <section className="pb-16 md:pb-20 bg-[#FAFAFA]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <motion.div {...reveal} className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-widest text-[#1B3B2B] mb-3">
              Engineering BOQ &amp; Quote Review
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-[-0.03em] leading-[1.06] text-[#121413]">
              Is your contractor&apos;s BOQ hiding inflated steel, missing items,
              or surprise costs?
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#525855] font-light leading-relaxed max-w-2xl">
              Before you send millions to site based on &ldquo;trust me&rdquo;
              and a confusing spreadsheet, let a licensed Eris structural
              engineer check your Bill of Quantities line by line.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#1B3B2B] text-[#FAFAFA] hover:bg-[#142C20] px-6 py-3.5 text-sm font-medium transition-colors"
              >
                <span>Book a Free 20-Min BOQ Review</span>
                <ArrowUpRight size={15} weight="regular" />
              </Link>
              <Link
                href="/projects/vihiga-residence/"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E2E5E2] bg-white hover:border-[#121413] text-[#121413] px-5 py-3.5 text-sm font-medium transition-colors"
              >
                <span>See a Real Itemized BOQ (KES 2.86M)</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Real Cost Overrun Anatomy */}
      <section className="py-20 bg-white border-y border-[#E2E5E2]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <motion.div {...reveal} className="max-w-2xl mb-12">
            <p className="text-xs font-mono uppercase tracking-widest text-[#1B3B2B] mb-2">
              Where Budgets Actually Leak
            </p>
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.025em] leading-[1.12] text-[#121413]">
              You rarely lose money in one big theft—you lose it in vague quotes.
            </h2>
            <p className="mt-3 text-base text-[#525855] font-light leading-relaxed">
              A typical 4-bedroom maisonette quoted at KES 14.8M often finishes
              at KES 19.6M (+32%) without adding a single extra room.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <motion.div
              {...reveal}
              className="lg:col-span-7 bg-[#121413] text-[#FAFAFA] rounded-xl p-7 sm:p-10 flex flex-col justify-between"
            >
              <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-white/60">
                    Case File Snapshot · 4-Bedroom Maisonette
                  </div>
                  <div className="mt-1 font-mono text-2xl sm:text-3xl font-normal">
                    KES 14.8M → 19.6M
                  </div>
                </div>
                <div className="font-mono text-xl sm:text-2xl text-[#FAFAFA] bg-[#1B3B2B] px-3.5 py-1.5 rounded-lg">
                  +32% Overrun
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {LEAK_ITEMS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 py-2.5 border-b border-white/10 last:border-b-0 text-sm"
                  >
                    <span className="text-white/85 font-light">{item.label}</span>
                    <span className="font-mono text-white shrink-0">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              {...reveal}
              className="lg:col-span-5 bg-[#F1F2F0] border border-[#E2E5E2] rounded-xl p-7 sm:p-10 flex flex-col justify-between space-y-6"
            >
              <div>
                <h3 className="text-xl font-medium tracking-tight text-[#121413]">
                  4 Signs Your Quote Needs an Audit
                </h3>
                <p className="mt-2 text-sm text-[#525855] font-light">
                  If two or more of these show up in your contractor&apos;s BOQ,
                  have an engineer check it before you pay a deposit:
                </p>

                <ul className="mt-6 space-y-4">
                  {RED_FLAGS.map((flag) => (
                    <li
                      key={flag}
                      className="flex items-start gap-3 text-sm text-[#121413] leading-relaxed"
                    >
                      <WarningCircle
                        size={18}
                        weight="regular"
                        className="text-[#1B3B2B] shrink-0 mt-0.5"
                      />
                      <span>{flag}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E2E5E2]">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 w-full rounded-lg bg-[#1B3B2B] text-[#FAFAFA] hover:bg-[#142C20] px-5 py-3 text-sm font-medium transition-colors"
                >
                  <span>Check My Quote on a Free 20-Min Call</span>
                  <ArrowUpRight size={15} weight="regular" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Three Common Padding Traps */}
      <section className="py-20 bg-[#FAFAFA]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <motion.div {...reveal} className="max-w-2xl mb-12">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.025em] text-[#121413]">
              How unverified BOQs pad the bill.
            </h2>
            <p className="mt-3 text-base text-[#525855] font-light leading-relaxed">
              We compare every quantity directly against your structural
              drawings and real Kenyan hardware rates.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {THREE_TRAPS.map((trap) => (
              <motion.div
                key={trap.index}
                {...reveal}
                className="bg-white border border-[#E2E5E2] rounded-xl p-7 space-y-3"
              >
                <div className="font-mono text-xs text-[#1B3B2B]">
                  {trap.index}
                </div>
                <h3 className="text-lg font-medium tracking-tight text-[#121413]">
                  {trap.title}
                </h3>
                <p className="text-sm text-[#525855] font-light leading-relaxed">
                  {trap.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Honest Offer Comparison */}
      <section className="py-20 bg-white border-t border-[#E2E5E2]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              {...reveal}
              className="bg-[#F1F2F0] border border-[#E2E5E2] rounded-xl p-8 sm:p-10 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="font-mono text-xs uppercase tracking-wider text-[#1B3B2B]">
                  Step 1 · Start Here
                </div>
                <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-[#121413]">
                  Free 20-Minute BOQ &amp; Plan Review
                </h3>
                <p className="text-sm sm:text-base text-[#525855] font-light leading-relaxed">
                  Walk through your existing quote or drawings live with an Eris
                  engineer. We spot obvious red flags, tell you if your budget is
                  realistic, and advise whether a full written audit makes sense.
                </p>
                <ul className="space-y-2.5 text-sm text-[#121413] pt-2">
                  {[
                    "20-minute call on Zoom, Google Meet, or WhatsApp",
                    "Immediate feedback on budget realism & major gaps",
                    "Zero obligation—keep the advice either way",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle
                        size={16}
                        weight="fill"
                        className="text-[#1B3B2B] shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1B3B2B] text-[#FAFAFA] hover:bg-[#142C20] px-6 py-3.5 text-sm font-medium transition-colors"
              >
                <span>Book Your Free 20-Min Review</span>
                <ArrowUpRight size={15} weight="regular" />
              </Link>
            </motion.div>

            <motion.div
              {...reveal}
              className="bg-[#1B3B2B] text-[#FAFAFA] rounded-xl p-8 sm:p-10 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="font-mono text-xs uppercase tracking-wider text-[#FAFAFA]/75">
                  Optional Full Deliverable · KES 25,000 – 45,000
                </div>
                <h3 className="text-2xl sm:text-3xl font-normal tracking-tight">
                  Written Line-by-Line BOQ &amp; Drawing Audit
                </h3>
                <p className="text-sm sm:text-base text-[#FAFAFA]/85 font-light leading-relaxed">
                  Need a complete written check before hiring a fundi or signing
                  a contractor? We audit every steel bar, concrete volume, and
                  BOQ line—and credit the fee toward your supervision or build if
                  you work with us.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                  <div className="rounded-lg bg-white/10 p-3.5 space-y-1.5">
                    <MagnifyingGlass size={18} weight="regular" />
                    <div className="font-medium">Line-by-Line Check</div>
                    <div className="text-[#FAFAFA]/75 font-light">
                      Flags padded or missing items.
                    </div>
                  </div>
                  <div className="rounded-lg bg-white/10 p-3.5 space-y-1.5">
                    <Scales size={18} weight="regular" />
                    <div className="font-medium">Steel &amp; Concrete Check</div>
                    <div className="text-[#FAFAFA]/75 font-light">
                      Verifies safe structural sizing.
                    </div>
                  </div>
                  <div className="rounded-lg bg-white/10 p-3.5 space-y-1.5">
                    <ShieldCheck size={18} weight="regular" />
                    <div className="font-medium">Milestone Payment Plan</div>
                    <div className="text-[#FAFAFA]/75 font-light">
                      Locks clean release checkpoints.
                    </div>
                  </div>
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FAFAFA] text-[#121413] hover:bg-[#F1F2F0] px-6 py-3.5 text-sm font-medium transition-colors"
              >
                <span>Request a Written Audit</span>
                <ArrowUpRight size={15} weight="regular" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <PrivateInquirySection />
    </main>
  );
}
