"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "../../data/projects";
import { fadeIn, staggerContainer } from "../../animations/fade";

export default function Projects() {
  return (
    <section id="projects" className="bg-[#0B1120] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.p variants={fadeIn} className="text-sm uppercase tracking-[0.4em] text-[#C9A227]">
            Projects
          </motion.p>
          <motion.h2 variants={fadeIn} className="mt-4 text-4xl font-bold text-white md:text-6xl">
            Selected work
          </motion.h2>

          <div className="mt-16 space-y-10">
            {projects.map((project) => (
              <motion.article
                variants={fadeIn}
                key={project.title}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition hover:border-[#C9A227]/50"
              >
                <div className="grid lg:grid-cols-2">
                  <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_30%,rgba(198,161,91,0.16),transparent_58%),linear-gradient(145deg,#111827,#080A0A)] p-8">
                    {project.image ? (
                      <Image src={project.image} alt={project.title} fill className="object-contain p-10 transition duration-700 group-hover:scale-105" unoptimized={project.image.endsWith(".svg")} />
                    ) : (
                      <div className="flex flex-col items-center gap-5 text-center">
                        <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-[#C6A15B]/25 bg-[#C6A15B]/10 text-[#D8BC78]">
                          <Code2 size={34} strokeWidth={1.4} />
                        </div>
                        <span className="text-xs uppercase tracking-[0.28em] text-white/45">Experimentation / prototypes</span>
                      </div>
                    )}
                  </div>

                  <div className="p-8 lg:p-12">
                    <p className="text-sm uppercase tracking-wider text-[#C9A227]">{project.category}</p>
                    <h3 className="mt-4 text-3xl font-bold text-white sm:text-4xl">{project.title}</h3>
                    <p className="mt-6 leading-relaxed text-gray-400">{project.description}</p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-gray-300">{tech}</span>
                      ))}
                    </div>

                    <h4 className="mt-8 font-semibold text-white">What it explores</h4>
                    <ul className="mt-4 space-y-2 text-sm text-gray-400">
                      {project.features.map((feature) => <li key={feature}>✓ {feature}</li>)}
                    </ul>

                    <div className="mt-8 flex flex-wrap gap-3">
                      {project.caseStudy && (
                        <a href={project.caseStudy} className="inline-flex items-center gap-2 rounded-full bg-[#C9A227] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#D8BC78]">
                          Read case study <ArrowUpRight size={16} />
                        </a>
                      )}
                      {project.github && project.github !== "#" && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm text-white/85 transition hover:bg-white/10">
                          <FaGithub size={18} /> GitHub <ArrowUpRight size={14} />
                        </a>
                      )}
                      {project.demo && project.demo !== "#" && (
                        <a href={project.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm text-white/85 transition hover:bg-white/10">
                          <ExternalLink size={16} /> Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
