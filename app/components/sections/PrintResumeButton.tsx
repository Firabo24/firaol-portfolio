"use client";

import { Printer } from "lucide-react";

export default function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-5 py-3 text-sm font-semibold text-[#0A0A0A] transition hover:bg-[#D8BC78] print:hidden"
    >
      <Printer size={16} /> Print / Save as PDF
    </button>
  );
}
