"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Layers3,
  Server,
  MapPinned,
  BrainCircuit,
} from "lucide-react";

export default function About() {
  const capabilities = [
    {
      icon: <Code2 size={18} />,
      title: "Frontend & Mobile",
      text: "Membangun tampilan web dan mobile modern, responsif, dan interaktif menggunakan React JS, Next.js, Flutter, Tailwind CSS, dan Inertia.",
      tags: ["React", "Next.js", "Flutter", "Tailwind"],
    },
    {
      icon: <Server size={18} />,
      title: "Backend Development",
      text: "Mengembangkan sistem backend, REST API, autentikasi, CRUD, dan integrasi database menggunakan Laravel dan MySQL.",
      tags: ["Laravel", "REST API", "MySQL"],
    },
    {
      icon: <Layers3 size={18} />,
      title: "Full Stack System",
      text: "Terbiasa membangun aplikasi dari perancangan fitur, frontend, backend, database, sampai deployment.",
      tags: ["Fullstack", "Deploy", "PWA"],
    },
    {
      icon: <BrainCircuit size={18} />,
      title: "AI & Data Project",
      text: "Memiliki pengalaman pada project CNN, Seq2Seq, klasifikasi sentimen, linear regression, dan pengolahan data.",
      tags: ["Python", "CNN", "Seq2Seq"],
    },
    {
      icon: <MapPinned size={18} />,
      title: "GIS & Mapping",
      text: "Mengembangkan aplikasi pemetaan lokasi menggunakan OpenLayers, React JS, dan data spasial untuk kebutuhan GIS.",
      tags: ["OpenLayers", "GIS", "Spatial"],
    },
    {
      icon: <Database size={18} />,
      title: "Database & API",
      text: "Mengelola database MySQL, PostgreSQL, dan MongoDB, membuat REST API, serta membangun integrasi data antara frontend dan backend.",
      tags: ["MySQL", "PostgreSQL", "MongoDB", "API"],
    },
  ];

  const highlights = [
    "Lulusan D4 Teknik Informatika Politeknik Caltex Riau (IPK 3,34)",
    "Maganghub Kemnaker di PTPN IV Regional III — Bidang Pengadaan & Teknologi Informasi",
    "Berpengalaman mengembangkan website resmi Masjid Raya An-Nur & Diskominfotik Provinsi Riau",
    "Mengerjakan sistem internal PT Bank Riau Kepri Syariah",
    "Membangun aplikasi enterprise GIS, POS, AI, dan mobile app (Flutter & Android)",
  ];

  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#78766E]">
            01 / About Me
          </p>

          <h2 className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight text-[#141413] md:text-5xl">
            Membangun produk digital yang{" "}
            <span className="italic text-[#575651]">rapi dan fungsional</span>.
          </h2>

          <p className="mt-6 text-base leading-8 text-[#575651]">
            Saya Muhammad Arif Ilham, lulusan D4 Teknik Informatika Politeknik
            Caltex Riau (IPK 3,34) dan Full Stack Developer yang terbiasa
            membangun aplikasi dari sisi frontend, mobile, hingga backend
            menggunakan Laravel, React JS, Inertia, Next.js, Flutter, Tailwind
            CSS, MySQL, PostgreSQL, MongoDB, REST API, dan Python.
          </p>

          <ul className="mt-8 space-y-3 border-t border-[#E6E4DC] pt-7">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-7 text-[#45443F]"
              >
                <span className="mt-2.5 h-1 w-4 shrink-0 bg-[#141413]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2">
          {capabilities.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E6E4DC] bg-[#FFFFFF] p-6 transition hover:border-[#C9C5B9]"
            >
              <div>
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1EFE8] text-[#141413]">
                  {card.icon}
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-[#141413]">
                  {card.title}
                </h3>

                <p className="mt-2.5 text-sm leading-7 text-[#6E6C65]">
                  {card.text}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#F1EFE8] pt-4">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#F7F6F2] px-2.5 py-1 font-mono text-[11px] text-[#575651]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
