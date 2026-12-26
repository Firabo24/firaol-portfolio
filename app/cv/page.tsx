import type { Metadata } from "next";
import Link from "next/link";
import PrintResumeButton from "../components/sections/PrintResumeButton";

export const metadata: Metadata = {
  title: "Résumé | Firaol Worku",
  description:
    "Résumé of Firaol Worku: software development, AI systems and digital health product building.",
};

const skills = [
  "React",
  "TypeScript",
  "JavaScript",
  "Python",
  "Node.js",
  "Express",
  "Vite",
  "Tailwind CSS",
  "IndexedDB",
  "Firebase SDK",
  "Machine learning",
  "Deep learning foundations",
  "LLM applications",
  "AI evaluation",
  "AI-assisted prototyping",
  "UI/UX",
  "Workflow modelling",
  "System architecture",
  "Git / GitHub",
  "Vercel",
];

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[#F5F2EB] px-4 py-8 text-[#171916] sm:px-8 print:bg-white print:p-0">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link href="/" className="text-sm text-[#70552B] hover:underline">← Back to portfolio</Link>
          <PrintResumeButton />
        </div>

        <article className="border border-[#D8D0C2] bg-white p-7 shadow-xl shadow-black/5 sm:p-12 print:border-0 print:p-0 print:shadow-none">
          <header className="border-b-2 border-[#C6A15B] pb-7">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8A6A36]">Software · AI · Digital health</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Firaol Worku Tegegne</h1>
            <p className="mt-3 text-lg text-[#5E625C]">Technology, AI & Digital Solutions Specialist</p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#555B53]">
              <a href="mailto:firabo24@gmail.com" className="hover:underline">firabo24@gmail.com</a>
              <a href="https://github.com/Firabo24" target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
              <a href="https://linkedin.com/in/firaolworku" target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a>
              <span>Addis Ababa, Ethiopia</span>
            </div>
          </header>

          <section className="py-7">
            <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#8A6A36]">Professional profile</h2>
            <p className="mt-3 text-sm leading-7 text-[#414740]">
              Product-minded software developer and healthcare-trained founder-builder working across
              AI systems, web development and digital health. Builds code-first prototypes and
              workflow-oriented interfaces, with a focus on making complex systems understandable,
              traceable and usable in constrained environments. Combines healthcare context with
              hands-on React/TypeScript development, Python and AI experimentation.
            </p>
          </section>

          <section className="border-t border-[#E6E0D5] py-7">
            <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#8A6A36]">Selected product work</h2>
            <div className="mt-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold">Jano Health — Founder & Product/Engineering Lead</h3>
                <span className="text-xs text-[#6B7068]">2026 – Present</span>
              </div>
              <p className="mt-1 text-xs text-[#6B7068]">Healthcare infrastructure prototype · Independent product development</p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#414740]">
                <li>Set product direction for a prototype focused on patient identity, information continuity, offline-first workflows, interoperability foundations and governed intelligence.</li>
                <li>Built a React/TypeScript workstation with facility-scoped patient registry and chart workflows, encounters, clinical and diagnostic views, synchronization, audit and administration surfaces.</li>
                <li>Implemented local persistence and synchronization-oriented workflows using IndexedDB, event history and queue/conflict visibility.</li>
                <li>Developed a bounded AI decision-support interface with task selection, optional record context and explicit human review dispositions.</li>
                <li>Documented architecture, product boundaries and evidence limitations. Demo data is synthetic; Fayda and Ministry of Health integrations are not configured or live.</li>
              </ul>
              <p className="mt-3 text-xs text-[#6B7068]">
                Project: github.com/Firabo24/jano-health-prototype- · Case study: /work/jano-health
              </p>
            </div>
          </section>

          <section className="border-t border-[#E6E0D5] py-7">
            <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#8A6A36]">Technical capabilities</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold">Software & product</h3>
                <p className="mt-1 text-sm leading-6 text-[#555B53]">React, TypeScript, JavaScript, HTML, CSS, Vite, Tailwind CSS, Node.js, Express, REST integration, IndexedDB, Firebase SDK, Git and GitHub.</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold">AI & data</h3>
                <p className="mt-1 text-sm leading-6 text-[#555B53]">Python, machine learning and deep learning foundations, LLM applications, AI agents, model evaluation and synthetic test design.</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold">Product practice</h3>
                <p className="mt-1 text-sm leading-6 text-[#555B53]">UI/UX, workflow modelling, information architecture, code-first prototyping, technical documentation and safety-aware interaction design.</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold">Tools & delivery</h3>
                <p className="mt-1 text-sm leading-6 text-[#555B53]">Command line, GitHub, Vercel, AI-assisted development workflows, interface implementation, video editing and animation.</p>
              </div>
            </div>
          </section>

          <section className="border-t border-[#E6E0D5] py-7">
            <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#8A6A36]">Education</h2>
            <div className="mt-4 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div><h3 className="text-sm font-semibold">Bachelor of Science in Nursing</h3><p className="text-sm text-[#555B53]">Dandi Boru College</p></div>
                <span className="text-xs text-[#6B7068]">Completed April 2026</span>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div><h3 className="text-sm font-semibold">Bachelor of Science in Accounting & Finance</h3><p className="text-sm text-[#555B53]">Rift Valley University College</p></div>
                <span className="text-xs text-[#6B7068]">Completed April 2026</span>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#555B53]">Clinical practice: Shambu General Hospital.</p>
          </section>

          <section className="border-t border-[#E6E0D5] py-7">
            <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-[#8A6A36]">Languages</h2>
            <p className="mt-3 text-sm leading-6 text-[#555B53]">English · Afaan Oromoo · Amharic · Arabic</p>
          </section>

          <footer className="border-t border-[#E6E0D5] pt-5 text-[10px] leading-5 text-[#777D74]">
            This résumé describes independent product development and prototype work. It does not claim
            production clinical deployment, clinical validation, regulatory approval or tenured enterprise
            product-design employment.
          </footer>
        </article>
      </div>
    </main>
  );
}
