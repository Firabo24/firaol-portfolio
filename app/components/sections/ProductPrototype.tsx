"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Activity,
  AlertCircle,
  Check,
  CheckCircle2,
  CircleHelp,
  Cloud,
  CloudOff,
  Database,
  FileClock,
  Search,
  ShieldCheck,
  Sparkles,
  Wifi,
  WifiOff,
} from "lucide-react";

type WorkspaceTab = "registry" | "sync" | "review";
type ReviewState = "not-reviewed" | "reviewed" | "needs-correction" | "dismissed";

const demoRecords = [
  { id: "JH-DEMO-001", name: "Demo Patient A", facility: "Horo Guduru · Demo facility", state: "Active", updated: "Today · local" },
  { id: "JH-DEMO-002", name: "Demo Patient B", facility: "Horo Guduru · Demo facility", state: "Needs review", updated: "Yesterday · local" },
  { id: "JH-DEMO-003", name: "Demo Patient C", facility: "West Shewa · Demo facility", state: "Merged", updated: "Dec 22 · local" },
];

const tabs: { id: WorkspaceTab; label: string }[] = [
  { id: "registry", label: "Patient registry" },
  { id: "sync", label: "Connectivity" },
  { id: "review", label: "AI review" },
];

export default function ProductPrototype() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("registry");
  const [query, setQuery] = useState("");
  const [offline, setOffline] = useState(false);
  const [pendingEvents, setPendingEvents] = useState(0);
  const [reviewState, setReviewState] = useState<ReviewState>("not-reviewed");

  const visibleRecords = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return demoRecords;
    return demoRecords.filter((record) =>
      [record.id, record.name, record.facility, record.state]
        .some((value) => value.toLowerCase().includes(normalized)),
    );
  }, [query]);

  const simulateOffline = () => {
    setOffline(true);
    setPendingEvents((count) => Math.max(count, 2));
  };

  const simulateReconnect = () => {
    setOffline(false);
    setPendingEvents(0);
  };

  return (
    <section aria-labelledby="interactive-prototype-title" className="py-20">
      <div className="mb-9 max-w-3xl">
        <p className="text-xs uppercase tracking-[0.28em] text-[#C6A15B]">04 / Code-first prototype</p>
        <h2 id="interactive-prototype-title" className="mt-4 text-3xl font-semibold sm:text-4xl">
          Explore the interaction model.
        </h2>
        <p className="mt-4 text-sm leading-7 text-white/55">
          This self-contained portfolio demonstration uses fictional records and local browser state.
          It illustrates interface decisions; it does not connect to Jano services, store patient data,
          run a clinical AI model or synchronize with a facility.
        </p>
      </div>

      <div className="overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#0E1112] shadow-[0_35px_110px_rgba(0,0,0,0.45)]">
        <div className="flex flex-col gap-4 border-b border-white/10 bg-[#141817] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex items-center gap-3">
            <Image src="/images/jano-primary-dark.svg" alt="Jano Health" width={140} height={60} className="h-9 w-auto max-w-[130px] object-contain object-left" />
            <span className="hidden h-6 w-px bg-white/10 sm:block" />
            <span className="text-xs text-white/50">Facility workspace</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/20 bg-amber-300/[0.07] px-3 py-1.5 text-[10px] uppercase tracking-wider text-amber-100/80">
              <ShieldCheck size={12} /> Synthetic data only
            </span>
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] uppercase tracking-wider ${
              offline ? "border-amber-300/25 bg-amber-300/[0.07] text-amber-100" : "border-emerald-300/20 bg-emerald-300/[0.06] text-emerald-100"
            }`}>
              {offline ? <WifiOff size={12} /> : <Wifi size={12} />}
              {offline ? "Offline simulation" : "Online simulation"}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1 border-b border-white/10 px-4 pt-3 sm:flex-row sm:px-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              aria-pressed={activeTab === tab.id}
              className={`rounded-t-xl border-b-2 px-4 py-3 text-left text-xs font-medium transition ${
                activeTab === tab.id
                  ? "border-[#C6A15B] bg-[#C6A15B]/[0.06] text-[#E8DCC6]"
                  : "border-transparent text-white/45 hover:bg-white/[0.03] hover:text-white/80"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="min-h-[360px] p-4 sm:p-7">
          {activeTab === "registry" && (
            <div>
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-white/35">Facility patient registry</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">Records in this workspace</h3>
                  <p className="mt-1 text-xs text-white/40">Local references only · fictional examples</p>
                </div>
                <label className="relative block w-full md:max-w-xs">
                  <span className="sr-only">Search synthetic patient records</span>
                  <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/35" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search name, local ID or state"
                    className="w-full rounded-xl border border-white/10 bg-black/25 py-2.5 pl-9 pr-3 text-xs text-white outline-none transition placeholder:text-white/30 focus:border-[#C6A15B]/55"
                  />
                </label>
              </div>

              <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
                <div className="hidden grid-cols-[1.1fr_1fr_0.8fr_0.8fr] gap-4 border-b border-white/10 bg-white/[0.03] px-4 py-3 text-[9px] uppercase tracking-[0.18em] text-white/35 sm:grid">
                  <span>Local reference</span><span>Demo record</span><span>Lifecycle</span><span>Last update</span>
                </div>
                {visibleRecords.map((record) => (
                  <div key={record.id} className="grid gap-2 border-b border-white/[0.06] px-4 py-4 last:border-0 sm:grid-cols-[1.1fr_1fr_0.8fr_0.8fr] sm:items-center sm:gap-4">
                    <span className="font-mono text-[11px] text-[#D8BC78]">{record.id}</span>
                    <span className="text-xs text-white/85">{record.name}<span className="mt-1 block text-[10px] text-white/35">{record.facility}</span></span>
                    <span className={`w-fit rounded-full px-2.5 py-1 text-[10px] ${
                      record.state === "Needs review" ? "bg-amber-300/10 text-amber-100" :
                      record.state === "Merged" ? "bg-white/10 text-white/50" :
                      "bg-emerald-300/10 text-emerald-100"
                    }`}>{record.state}</span>
                    <span className="text-[10px] text-white/40">{record.updated}</span>
                  </div>
                ))}
                {visibleRecords.length === 0 && (
                  <div className="px-4 py-12 text-center text-xs text-white/40">No synthetic records match that search.</div>
                )}
              </div>
              <p className="mt-3 text-[10px] text-white/35">Search is interactive and runs only against the three fictional records above.</p>
            </div>
          )}

          {activeTab === "sync" && (
            <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/35">Synchronization state</p>
                <h3 className="mt-2 text-xl font-semibold text-white">Make the connection state visible.</h3>
                <p className="mt-3 max-w-xl text-sm leading-7 text-white/55">
                  This small interaction shows how a local workflow can explain pending work and the next available action when a connection changes.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <button type="button" onClick={simulateOffline} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs text-white/80 transition hover:border-amber-200/40">
                    <CloudOff size={14} /> Simulate offline
                  </button>
                  <button type="button" onClick={simulateReconnect} disabled={!offline && pendingEvents === 0} className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-4 py-2.5 text-xs font-semibold text-[#0A0A0A] transition hover:bg-[#D8BC78] disabled:cursor-not-allowed disabled:opacity-40">
                    <Cloud size={14} /> Simulate reconnect
                  </button>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/25 p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-white">Local sync queue</span>
                  {offline ? <AlertCircle size={17} className="text-amber-200" /> : <CheckCircle2 size={17} className="text-emerald-200" />}
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white/[0.04] p-4">
                    <p className="text-[9px] uppercase tracking-wider text-white/35">Pending events</p>
                    <p className="mt-2 text-3xl font-semibold tabular-nums text-white">{pendingEvents}</p>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] p-4">
                    <p className="text-[9px] uppercase tracking-wider text-white/35">Connection</p>
                    <p className="mt-2 text-sm font-semibold text-white">{offline ? "Unavailable" : "Available"}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-white/10 p-3">
                  <FileClock size={16} className="mt-0.5 shrink-0 text-[#D8BC78]" />
                  <p className="text-[11px] leading-5 text-white/55">
                    {offline
                      ? "Demo changes are held locally in this page state. Reconnect to clear the simulated queue."
                      : "No simulated events are waiting. The demonstration is ready for another offline round."}
                  </p>
                </div>
              </div>
              <p className="text-[10px] leading-5 text-white/35 lg:col-span-2">This is a UI-only simulation. It does not test the Jano synchronization engine or connect to a server.</p>
            </div>
          )}

          {activeTab === "review" && (
            <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-white/35">Governed assistance pattern</p>
                <h3 className="mt-2 text-xl font-semibold text-white">Review before recording a disposition.</h3>
                <p className="mt-3 text-sm leading-7 text-white/55">
                  A review state is explicit, reversible in this demo and separate from the record itself.
                </p>
                <div className="mt-6 rounded-xl border border-white/10 bg-black/25 p-4">
                  <div className="flex items-center gap-2 text-[#D8BC78]"><Sparkles size={15} /><span className="text-xs font-semibold">Example task</span></div>
                  <p className="mt-3 text-sm text-white">Record completeness check</p>
                  <p className="mt-1 text-[11px] leading-5 text-white/40">Non-clinical metadata · synthetic record</p>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/25 p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-white">Illustrative output</span>
                  <span className="rounded-full border border-amber-300/20 bg-amber-300/[0.06] px-2.5 py-1 text-[9px] uppercase tracking-wider text-amber-100/75">Not generated by AI</span>
                </div>
                <div className="mt-4 flex items-start gap-3 rounded-xl bg-white/[0.04] p-4">
                  <CircleHelp size={17} className="mt-0.5 shrink-0 text-[#D8BC78]" />
                  <div>
                    <p className="text-xs font-semibold text-white">One non-clinical field needs attention</p>
                    <p className="mt-2 text-xs leading-6 text-white/55">The fictional record does not include a locality value. Confirm the information through the appropriate workflow before updating the record.</p>
                  </div>
                </div>
                <div className="mt-5">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-white/35">Record review disposition</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button type="button" onClick={() => setReviewState("reviewed")} aria-pressed={reviewState === "reviewed"} className={`rounded-full border px-3 py-2 text-[10px] transition ${
                      reviewState === "reviewed" ? "border-emerald-200/40 bg-emerald-200/10 text-emerald-100" : "border-white/15 text-white/65 hover:border-white/35"
                    }`}>Reviewed</button>
                    <button type="button" onClick={() => setReviewState("needs-correction")} aria-pressed={reviewState === "needs-correction"} className={`rounded-full border px-3 py-2 text-[10px] transition ${
                      reviewState === "needs-correction" ? "border-amber-200/40 bg-amber-200/10 text-amber-100" : "border-white/15 text-white/65 hover:border-white/35"
                    }`}>Needs correction</button>
                    <button type="button" onClick={() => setReviewState("dismissed")} aria-pressed={reviewState === "dismissed"} className={`rounded-full border px-3 py-2 text-[10px] transition ${
                      reviewState === "dismissed" ? "border-white/25 bg-white/10 text-white" : "border-white/15 text-white/65 hover:border-white/35"
                    }`}>Dismiss</button>
                  </div>
                  {reviewState !== "not-reviewed" && (
                    <p role="status" className="mt-3 flex items-center gap-2 text-[10px] text-white/50">
                      <Check size={13} className="text-emerald-200" /> Demo disposition: {reviewState.replace("-", " ")}.
                    </p>
                  )}
                </div>
              </div>
              <p className="text-[10px] leading-5 text-white/35 lg:col-span-2">This is a non-clinical interaction mock. It does not call an AI model, process patient data or write to an audit service.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
