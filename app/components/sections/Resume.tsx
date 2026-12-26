"use client";

import { motion } from "framer-motion";
import { FileText, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { fadeIn, staggerContainer } from "../../animations/fade";

export default function Resume() {
  return (
    <section className="bg-black/20 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl md:p-16"
        >
          <motion.div variants={fadeIn}>
            <FileText className="mx-auto h-14 w-14 text-[#C9A227]" />
          </motion.div>
          <motion.h2 variants={fadeIn} className="mt-8 text-4xl font-bold text-white md:text-5xl">
            Résumé & professional profile
          </motion.h2>
          <motion.p variants={fadeIn} className="mx-auto mt-5 max-w-2xl text-gray-400">
            Explore my work across software development, AI systems, healthcare workflows and
            independent product building. The résumé page is printable and can be saved as a PDF.
          </motion.p>
          <motion.div variants={fadeIn} className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="/cv"
              className="inline-flex items-center gap-3 rounded-full bg-[#C9A227] px-8 py-4 font-semibold text-black transition hover:bg-[#D8BC78]"
            >
              View résumé <ArrowUpRight size={18} />
            </a>
            <a
              href="https://github.com/Firabo24"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 text-white transition hover:bg-white/10"
            >
              <FaGithub size={20} /> GitHub <ArrowUpRight size={14} />
            </a>
            <a
              href="https://linkedin.com/in/firaolworku"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 text-white transition hover:bg-white/10"
            >
              <FaLinkedin size={20} /> LinkedIn <ArrowUpRight size={14} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
