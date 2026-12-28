"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Brain,
  Database,
  Network,
  ShieldCheck,
  Smartphone,
  WifiOff,
} from "lucide-react";

const layers = [
  {
    title: "Workstation experience",
    status: "Implemented interface",
    items: ["React + TypeScript", "Patient registry and chart", "Clinical, diagnostics and referral views", "Audit and synchronization workspaces"],
    icon: Smartphone,
  },
  {
    title: "Local data and integrity",
    status: "Prototype implementation",
    items: ["IndexedDB-backed local persistence", "Domain event history", "Hash-chained audit records", "Outgoing synchronization queue"],
    icon: Database,
  },
  {
    title: "Synchronization boundary",
    status: "Prototype workflow",
    items: ["Push and pull synchronization", "Incremental catch-up", "Retry and queue visibility", "Conflict isolation and review"],
    icon: WifiOff,
  },
  {
    title: "Service and interoperability",
    status: "Adapter-based development",
    items: ["Express service layer", "Firebase / Firestore adapter code", "FHIR-related gateway and test coverage", "No live national exchange claimed"],
    icon: Network,
  },
  {
    title: "Governed AI interface",
    status: "Decision-support prototype",
    items: ["Task-scoped requests", "Optional patient context", "Clinician review disposition", "No autonomous diagnosis or prescribing"],
    icon: Brain,
  },
  {
    title: "National and production gates",
    status: "Not configured / not approved",
    items: ["Fayda adapter: NOT_CONFIGURED", "Ministry / hospital links: not live", "Production auth adapter: fail-closed", "Clinical and regulatory validation outstanding"],
    icon: ShieldCheck,
  },
];

export default function Architecture() {
  return (
    <section className="bg-[#0B1120] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-xs uppercase tracking-[0.35em] text-[#C6A15B]">System architecture</p>
        <div className="mt-5 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <h2 className="max-w-3xl text-4xl font-bold text-white sm:text-5xl">How Jano Health is structured</h2>
          <p className="max-w-xl text-sm leading-7 text-gray-400">
            The architecture makes local work, synchronization, identity and AI boundaries explicit.
            The statuses below describe the current prototype—not a production deployment.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {layers.map((layer, index) => {
            const Icon = layer.icon;
            return (
              <motion.article
                key={layer.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-[#C6A15B]/35"
              >
                <div className="flex items-start justify-between gap-3">
                  <Icon className="h-8 w-8 text-[#C6A15B]" strokeWidth={1.6} />
                  <span className="max-w-[58%] rounded-full border border-white/10 px-2.5 py-1 text-right text-[9px] uppercase tracking-wider text-gray-400">
                    {layer.status}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{layer.title}</h3>
                <ul className="mt-5 space-y-3 text-sm text-gray-400">
                  {layer.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-[#C6A15B]">↳</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-8 flex gap-3 rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] p-5">
          <Activity className="mt-0.5 h-5 w-5 shrink-0 text-amber-200" />
          <p className="text-xs leading-6 text-amber-100/75">
            Prototype boundary: demo identities and records are synthetic. Jano does not currently claim
            live Fayda verification, Ministry of Health connectivity, hospital deployment, production
            authentication, clinical validation or authorization for patient care.
          </p>
        </div>
      </div>
    </section>
  );
}
