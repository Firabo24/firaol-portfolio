import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import ProductPrototype from "../../components/sections/ProductPrototype";
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Database,
  GitBranch,
  LockKeyhole,
  RefreshCw,
  ShieldCheck,
  WifiOff,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Jano Health Case Study | Firaol Worku",
  description:
    "A product and engineering case study of Jano Health: an offline-first healthcare infrastructure prototype for identity, continuity, interoperability and governed intelligence.",
};

const principles = [
  {
    icon: WifiOff,
    title: "Design for interruption",
    copy: "A weak connection should change the synchronization state, not erase the user's ability to continue a local workflow.",
  },
  {
    icon: Database,
    title: "Make record history legible",
    copy: "Local records, identity matches, event history and synchronization state need visible boundaries and traceable changes.",
  },
  {
    icon: ShieldCheck,
    title: "Treat uncertainty honestly",
    copy: "Unknown, unverified and unavailable are distinct states. The interface should not imply certainty that the system cannot prove.",
  },
  {
    icon: Bot,
    title: "Keep people accountable",
    copy: "AI can prepare decision-support information, but qualified professionals retain responsibility for clinical decisions.",
  },
];

const workflow = [
  ["01", "Open a facility workspace", "The signed-in role and facility scope determine which records and actions are available."],
  ["02", "Find or register a record", "Search by local record reference and available demographics, with duplicate and lifecycle states made visible."],
  ["03", "Review the longitudinal context", "Bring encounters and relevant record history together without treating an uncertain match as verified identity."],
  ["04", "Use assistance, when appropriate", "A practitioner can request bounded decision support with optional patient context and a clear safety boundary."],
  ["05", "Save with an audit trail", "Local persistence, domain events and audit records keep changes traceable during interrupted connectivity."],
  ["06", "Synchronize when available", "Queued changes can be pushed and pulled; divergent versions are surfaced rather than silently overwritten."],
];

const productSurfaces = [
  {
    icon: ClipboardCheck,
    title: "Facility patient registry",
    tag: "Implemented interface",
    copy: "A searchable registry with triage and lifecycle filters, facility-scoped visibility, and an explicit registration entry point.",
    detail: "Search covers local MRN, name, phone and locality fields. The registry is designed around the facility context rather than an unrestricted global list.",
  },
  {
    icon: RefreshCw,
    title: "Synchronization workspace",
    tag: "Prototype workflow",
    copy: "A dedicated view makes pending outgoing events, synchronized items and version conflicts visible to the operator.",
    detail: "The interface supports a simulated offline round and push/pull actions. Simulation controls are not evidence of a live multi-hospital network.",
  },
  {
    icon: Bot,
    title: "AI decision-support review",
    tag: "Bounded AI interface",
    copy: "The practitioner selects a task, optionally attaches patient context, reviews the generated response and records a disposition.",
    detail: "Accepted, modified and rejected review outcomes are captured in the audit service. The interface states that AI does not autonomously diagnose or prescribe.",
  },
];

const architecture = [
  {
    title: "Experience layer",
    subtitle: "React + TypeScript workstation",
    body: "Dashboard, patient registry and charts, encounters, appointments, clinical workflows, diagnostics, referrals, AI support, synchronization, reports, administration and audit.",
  },
  {
    title: "Local data boundary",
    subtitle: "IndexedDB-backed persistence",
    body: "Local records, domain events, audit history and an outgoing synchronization queue support work during interrupted connectivity.",
  },
  {
    title: "Synchronization boundary",
    subtitle: "Push / pull + conflict visibility",
    body: "The sync engine exposes connection and queue state, incremental catch-up and conflict handling instead of hiding divergent changes.",
  },
  {
    title: "Service and integration boundary",
    subtitle: "Express services + adapters",
    body: "Backend and interoperability code is separated behind service boundaries. Production identity and national integrations remain gated until authorized and configured.",
  },
];

export default function JanoHealthCaseStudy() {
  return (
    <main className="min-h-screen bg-[#080A0A] text-[#F4EFE5] selection:bg-[#C6A15B] selection:text-[#0A0A0A]">
      <div className="pointer-events-none fixed inset-0 -z-0 opacity-40" style={{ backgroundImage: "radial-gradient(ellipse at 80% 0%, rgba(198,161,91,0.16), transparent 38%), radial-gradient(ellipse at 0% 45%, rgba(216,188,120,0.08), transparent 34%)" }} />
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-24 pt-8 sm:px-8 lg:px-12">
        <nav className="flex items-center justify-between border-b border-white/10 pb-5">
          <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-[#D8BC78] transition hover:text-white">
            <ArrowLeft size={16} /> Back to portfolio
          </Link>
          <span className="text-xs uppercase tracking-[0.28em] text-white/40">Selected work / 01</span>
        </nav>

        <header className="grid gap-12 pb-20 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pt-24">
          <div>
            <div className="mb-6 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em]">
              <span className="rounded-full border border-[#C6A15B]/40 px-3 py-1.5 text-[#D8BC78]">Healthcare infrastructure</span>
              <span className="text-white/40">Independent founder-builder</span>
            </div>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
              Designing for care that <span className="text-[#C6A15B]">cannot wait for a connection.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
              Jano Health is a healthcare infrastructure prototype exploring how patient identity, record continuity, synchronization and governed decision support can work together in low-connectivity settings.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="https://github.com/Firabo24/jano-health-prototype-" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#0A0A0A] transition hover:bg-[#D8BC78]">
                View source repository <ArrowUpRight size={16} />
              </a>
              <a href="#product-experience" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm text-white/80 transition hover:border-[#C6A15B]/60 hover:text-white">
                Explore the product <ArrowDown size={16} />
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] border border-[#C6A15B]/25 bg-[#111312]/90 p-6 shadow-[0_30px_100px_rgba(0,0,0,0.45)] sm:p-8">
            <div className="mb-8 flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.28em] text-white/40">Official product identity</span>
              <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-[10px] uppercase tracking-wider text-[#D8BC78]">Prototype</span>
            </div>
            <div className="flex min-h-36 items-center justify-center rounded-2xl bg-[#0A0A0A] px-5 py-8">
              <Image src="/images/jano-primary-dark.svg" alt="Jano Health — Care. Connected. Intelligent. Anywhere." width={420} height={180} priority className="h-auto w-full max-w-[360px] object-contain" />
            </div>
            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">Product focus</p>
                <p className="mt-2 text-sm font-medium text-white">Continuity + trust</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">Build approach</p>
                <p className="mt-2 text-sm font-medium text-white">Code-first prototyping</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">Primary users</p>
                <p className="mt-2 text-sm font-medium text-white">Healthcare teams</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">Evidence boundary</p>
                <p className="mt-2 text-sm font-medium text-white">Synthetic demo data</p>
              </div>
            </div>
            <p className="mt-5 text-xs leading-6 text-white/40">
              The supplied SVG is a controlled prototype asset derived from the approved raster identity; it is not a manually refined production vector master.
            </p>
          </div>
        </header>

        <section className="grid gap-8 border-y border-white/10 py-12 md:grid-cols-4">
          <div><p className="text-xs uppercase tracking-[0.2em] text-white/40">My role</p><p className="mt-2 text-sm text-white/85">Founder · product direction · architecture · implementation</p></div>
          <div><p className="text-xs uppercase tracking-[0.2em] text-white/40">Product stage</p><p className="mt-2 text-sm text-white/85">Working software prototype</p></div>
          <div><p className="text-xs uppercase tracking-[0.2em] text-white/40">Core stack</p><p className="mt-2 text-sm text-white/85">React · TypeScript · Vite · IndexedDB</p></div>
          <div><p className="text-xs uppercase tracking-[0.2em] text-white/40">Design method</p><p className="mt-2 text-sm text-white/85">Workflow modelling + code prototypes</p></div>
        </section>

        <section className="grid gap-12 py-20 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#C6A15B]">01 / Problem framing</p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">The hard part is not another form. It is preserving context across interruptions.</h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-white/65">
            <p>
              Healthcare information can be split across paper files, local registers and disconnected facility systems. When a person moves between care settings, teams may need to repeat work or make decisions with incomplete context. Intermittent connectivity adds another failure point: a digital workflow that assumes a stable network can become a bottleneck.
            </p>
            <p>
              I framed Jano around a continuity problem: keep local work understandable and traceable, make synchronization status explicit, and prevent an identity match or AI-generated suggestion from being mistaken for verified truth.
            </p>
            <div className="rounded-2xl border border-[#C6A15B]/20 bg-[#C6A15B]/[0.06] p-5 text-sm leading-7 text-[#E8DCC6]">
              <strong className="font-semibold text-[#D8BC78]">Research honesty:</strong> this case study documents product hypotheses, workflow modelling and implemented prototype behaviour. It does not claim completed formal user interviews, clinical usability validation or a live facility deployment. Those are planned validation steps.
            </div>
          </div>
        </section>

        <section className="py-8">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C6A15B]">02 / Design principles</p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">Four principles shaped the experience.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item) => {
              const Icon = item.icon;
              return <article key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
                <Icon className="text-[#C6A15B]" size={25} strokeWidth={1.6} />
                <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/55">{item.copy}</p>
              </article>;
            })}
          </div>
        </section>

        <section id="product-experience" className="scroll-mt-10 py-20">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.28em] text-[#C6A15B]">03 / Product experience</p>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">One product, three critical moments.</h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-white/50">These are real interface areas in the codebase; descriptions distinguish implemented UI from simulated or not-yet-connected infrastructure.</p>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {productSurfaces.map((surface) => {
              const Icon = surface.icon;
              return <article key={surface.title} className="flex flex-col rounded-2xl border border-white/10 bg-[#111312] p-6">
                <div className="flex items-center justify-between gap-3">
                  <Icon size={25} className="text-[#C6A15B]" strokeWidth={1.6} />
                  <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/45">{surface.tag}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{surface.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/70">{surface.copy}</p>
                <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-6 text-white/45">{surface.detail}</p>
              </article>;
            })}
          </div>
        </section>

        <ProductPrototype />

        <section className="rounded-[2rem] border border-white/10 bg-[#111312] p-6 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#C6A15B]">04 / End-to-end journey</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">From a local record to a traceable update.</h2>
              <p className="mt-5 text-sm leading-7 text-white/55">The workflow is designed to show where an action happens, what context it uses and what remains pending when the connection drops.</p>
            </div>
            <div className="space-y-3">
              {workflow.map(([number, title, copy]) => (
                <div key={number} className="grid grid-cols-[42px_1fr] gap-4 rounded-xl border border-white/10 bg-black/20 p-4 sm:grid-cols-[52px_1fr] sm:p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A15B]/35 text-xs font-semibold text-[#D8BC78]">{number}</span>
                  <div>
                    <h3 className="font-semibold text-white">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-white/50">{copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C6A15B]">05 / System thinking</p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">The interface reflects the underlying boundaries.</h2>
            <p className="mt-4 text-sm leading-7 text-white/55">This is the current prototype architecture, not a claim that every external service is production-connected.</p>
          </div>
          <div className="grid gap-3">
            {architecture.map((layer, index) => (
              <div key={layer.title} className="grid gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:grid-cols-[minmax(180px,0.55fr)_minmax(220px,0.8fr)_1.5fr] md:items-center md:gap-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#C6A15B]/10 text-xs text-[#D8BC78]">0{index + 1}</span>
                  <h3 className="font-semibold text-white">{layer.title}</h3>
                </div>
                <p className="text-sm text-[#D8BC78]">{layer.subtitle}</p>
                <p className="text-sm leading-7 text-white/55">{layer.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 p-5">
              <div className="flex items-center gap-2 text-[#D8BC78]"><GitBranch size={18} /> <span className="text-sm font-semibold">Human-governed AI</span></div>
              <p className="mt-3 text-sm leading-7 text-white/55">The AI screen exposes task selection, optional context, response source and review disposition. A practitioner remains responsible for verifying the output; the system is not presented as an autonomous clinician.</p>
            </div>
            <div className="rounded-2xl border border-white/10 p-5">
              <div className="flex items-center gap-2 text-[#D8BC78]"><LockKeyhole size={18} /> <span className="text-sm font-semibold">Identity and integration gates</span></div>
              <p className="mt-3 text-sm leading-7 text-white/55">The national identity adapter is explicitly NOT_CONFIGURED. Jano-local record references are not Fayda IDs, and no live Ministry of Health or hospital integration is claimed.</p>
            </div>
          </div>
        </section>

        <section className="grid gap-10 border-t border-white/10 py-20 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#C6A15B]">06 / Implementation and evidence</p>
            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">A working software prototype, with clear limits.</h2>
            <p className="mt-5 text-sm leading-7 text-white/55">The repository includes regression suites for offline architecture, failure recovery, security boundaries, patient and encounter workflows, diagnostics, FHIR-related interoperability, identity and consent, synchronization and backend adapters.</p>
            <p className="mt-4 text-sm leading-7 text-white/55">These are software tests. They do not establish clinical effectiveness, regulatory approval, production readiness or patient safety.</p>
          </div>
          <div className="space-y-3">
            <div className="flex gap-3 rounded-xl border border-emerald-300/15 bg-emerald-300/[0.05] p-4">
              <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-300" size={19} />
              <div><p className="text-sm font-semibold text-white">Implemented in the prototype</p><p className="mt-1 text-xs leading-6 text-white/55">Facility-scoped workspace, patient registry and chart flows, local persistence, synchronization UI, audit surfaces and an AI decision-support review interface.</p></div>
            </div>
            <div className="flex gap-3 rounded-xl border border-amber-300/15 bg-amber-300/[0.05] p-4">
              <Activity className="mt-0.5 shrink-0 text-amber-300" size={19} />
              <div><p className="text-sm font-semibold text-white">Still gated or unvalidated</p><p className="mt-1 text-xs leading-6 text-white/55">Production authentication, authorized Fayda integration, live Ministry or hospital connectivity, formal clinician usability studies, clinical validation and controlled pilot authorization.</p></div>
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-[#C6A15B]/25 bg-gradient-to-br from-[#1A1710] to-[#101211] p-7 sm:p-10">
          <p className="text-xs uppercase tracking-[0.28em] text-[#C6A15B]">07 / What comes next</p>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl">Validate the workflow with the people who will depend on it.</h2>
          <p className="mt-5 max-w-3xl text-sm leading-7 text-white/65">The next design cycle is structured co-design with clinicians, health-information staff and facility administrators, followed by task-based usability testing under simulated low-bandwidth and offline conditions. Findings should change the product—not simply decorate the case study.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://github.com/Firabo24/jano-health-prototype-" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-6 py-3 text-sm font-semibold text-[#0A0A0A] transition hover:bg-[#D8BC78]">
              Explore implementation <Code2 size={16} />
            </a>
            <Link href="/#contact" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm text-white/80 transition hover:border-[#C6A15B]/60 hover:text-white">
              Contact me <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        <footer className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/35 sm:flex-row">
          <span>Jano Health · Care. Connected. Intelligent. Anywhere.</span>
          <Link href="/#projects" className="inline-flex items-center gap-2 hover:text-white">Back to selected work <ArrowUpRight size={13} /></Link>
        </footer>
      </div>
    </main>
  );
}
