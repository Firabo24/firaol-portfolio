"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Database,
  RefreshCw,
  ShieldCheck,
  WifiOff,
} from "lucide-react";
import { janoFeatures } from "../../data/jano";

const icons = [Database, WifiOff, ShieldCheck, Bot];

export default function JanoHealth() {
  return (
    <section id="jano-health" className="relative overflow-hidden bg-[#0A0A0A] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-[#C6A15B]/35 px-3 py-1.5 text-[10px] uppercase tracking-[0.24em] text-[#D8BC78]">
            Featured product case study
          </span>
          <span className="text-xs text-white/40">Working software prototype · synthetic demo data</span>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <Image
              src="/images/jano-primary-dark.svg"
              alt="Jano Health — Care. Connected. Intelligent. Anywhere."
              width={420}
              height={180}
              className="mb-8 h-auto w-full max-w-[330px] object-contain object-left"
            />
            <p className="max-w-2xl text-lg leading-8 text-white/65">
              Healthcare infrastructure for connected patient identity, information continuity,
              interoperability foundations and governed intelligence—designed with low-connectivity
              environments in mind.
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/45">
              The product is in prototype development. Demo records are synthetic; the Fayda adapter
              remains not configured, and no live hospital or Ministry of Health connection is claimed.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/work/jano-health"
                className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#0A0A0A] transition hover:bg-[#D8BC78]"
              >
                Explore the case study <ArrowUpRight size={16} />
              </Link>
              <a
                href="https://github.com/Firabo24/jano-health-prototype-"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm text-white/80 transition hover:border-[#C6A15B]/60 hover:text-white"
              >
                Source code <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="rounded-[2rem] border border-[#C6A15B]/20 bg-[#141514] p-4 shadow-2xl sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <p className="text-sm font-semibold text-white">Facility workspace</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/35">Illustrative product composition</p>
              </div>
              <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-[10px] uppercase tracking-wider text-amber-200">
                Synthetic demo
              </span>
            </div>

            <div className="grid gap-4 pt-4 sm:grid-cols-[150px_1fr]">
              <aside className="hidden space-y-2 border-r border-white/10 pr-4 text-xs text-white/45 sm:block">
                {["Overview", "Patients", "Encounters", "Synchronization", "Audit history"].map((item, index) => (
                  <div key={item} className={`rounded-lg px-3 py-2 ${index === 1 ? "bg-[#C6A15B]/10 text-[#D8BC78]" : ""}`}>
                    {item}
                  </div>
                ))}
              </aside>
              <div className="min-w-0 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-white/45">Registry</p>
                    <h3 className="mt-1 text-xl font-semibold text-white">Patient records</h3>
                  </div>
                  <span className="text-[10px] text-white/35">Facility-scoped</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-black/25 p-4">
                    <Database className="text-[#D8BC78]" size={18} />
                    <p className="mt-3 text-xs font-semibold text-white">Local records</p>
                    <p className="mt-1 text-[10px] text-white/40">Persisted for the current demo</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-black/25 p-4">
                    <RefreshCw className="text-[#D8BC78]" size={18} />
                    <p className="mt-3 text-xs font-semibold text-white">Sync state</p>
                    <p className="mt-1 text-[10px] text-white/40">Queue and conflicts visible</p>
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/25 p-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="text-xs font-semibold text-white">Recent registry activity</span>
                    <span className="text-[10px] text-[#D8BC78]">Illustrative</span>
                  </div>
                  {["JH-DEMO-001 · Record opened", "JH-DEMO-002 · Local update pending", "JH-DEMO-003 · Review required"].map((row) => (
                    <div key={row} className="border-b border-white/5 py-3 text-[10px] text-white/50 last:border-0">{row}</div>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-4 text-[10px] leading-5 text-white/35">
              Conceptual portfolio view built from implemented product concepts; not a screenshot of a live clinical system.
            </p>
          </motion.div>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {janoFeatures.map((feature, index) => {
            const Icon = icons[index];
            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition hover:border-[#C6A15B]/35"
              >
                <Icon className="h-7 w-7 text-[#C6A15B]" strokeWidth={1.6} />
                <h3 className="mt-5 text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/50">{feature.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
