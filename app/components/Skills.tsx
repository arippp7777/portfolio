"use client";

import { motion } from "framer-motion";
import {
  FaLaravel,
  FaReact,
  FaPhp,
  FaJs,
  FaGitAlt,
  FaPython,
} from "react-icons/fa";
import {
  SiNextdotjs,
  SiTailwindcss,
  SiMysql,
  SiPostgresql,
  SiFlutter,
  SiTypescript,
  SiMongodb,
} from "react-icons/si";
import {
  Code2,
  Database,
  BrainCircuit,
  MapPinned,
  Server,
} from "lucide-react";

export default function Skills() {
  const skills = [
    { name: "Laravel", icon: <FaLaravel />, type: "Backend" },
    { name: "React JS", icon: <FaReact />, type: "Frontend" },
    { name: "Next.js", icon: <SiNextdotjs />, type: "Frontend" },
    { name: "Inertia.js", icon: <FaReact />, type: "Frontend" },
    { name: "Flutter", icon: <SiFlutter />, type: "Mobile" },
    { name: "Tailwind CSS", icon: <SiTailwindcss />, type: "Frontend" },
    { name: "MySQL", icon: <SiMysql />, type: "Database" },
    { name: "PostgreSQL", icon: <SiPostgresql />, type: "Database" },
    { name: "MongoDB", icon: <SiMongodb />, type: "Database" },
    { name: "PHP", icon: <FaPhp />, type: "Backend" },
    { name: "JavaScript", icon: <FaJs />, type: "Language" },
    { name: "TypeScript", icon: <SiTypescript />, type: "Language" },
    { name: "Python", icon: <FaPython />, type: "AI & Data" },
    { name: "Machine Learning", icon: <BrainCircuit size={16} />, type: "AI & Data" },
    { name: "GIS OpenLayers", icon: <MapPinned size={16} />, type: "GIS" },
    { name: "Tableau", icon: <Database size={16} />, type: "Data Viz" },
    { name: "Git", icon: <FaGitAlt />, type: "Tools" },
  ];

  const categories = [
    {
      title: "Frontend",
      desc: "Membangun UI modern, responsif, dan interaktif.",
      icon: <Code2 size={18} />,
      items: ["React JS", "Next.js", "Inertia.js", "Flutter", "Tailwind CSS", "TypeScript"],
    },
    {
      title: "Backend",
      desc: "Membangun sistem, API, autentikasi, dan logic aplikasi.",
      icon: <Server size={18} />,
      items: ["Laravel", "PHP", "REST API", "JavaScript"],
    },
    {
      title: "Database",
      desc: "Mengelola data aplikasi dan integrasi backend.",
      icon: <Database size={18} />,
      items: ["MySQL", "PostgreSQL", "MongoDB", "Data Modeling"],
    },
    {
      title: "AI, Data & GIS",
      desc: "Project machine learning, data analysis, dan peta digital.",
      icon: <BrainCircuit size={18} />,
      items: ["Python", "Machine Learning", "GIS OpenLayers", "Tableau"],
    },
  ];

  return (
    <section
      id="skills"
      className="border-t border-[#E6E4DC] bg-[#F1EFE8]/50 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#78766E]">
              02 / Tech Stack
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight text-[#141413] md:text-5xl">
              Skill &amp;{" "}
              <span className="italic text-[#575651]">Technologies</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#575651]">
            Teknologi yang saya gunakan untuk membangun aplikasi full stack,
            sistem informasi, dashboard, GIS, dan machine learning.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E6E4DC] bg-[#FFFFFF] p-6"
            >
              <div>
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F6F2] text-[#141413]">
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold text-[#141413]">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#6E6C65]">
                  {category.desc}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[#F1EFE8] pt-4">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#E6E4DC] bg-[#F7F6F2] px-3 py-1 text-xs font-medium text-[#45443F]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 border-t border-[#E6E4DC] pt-10">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#78766E]">
            Tools &amp; Ecosystem
          </p>
          <div className="flex flex-wrap gap-2.5">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#E6E4DC] bg-[#FFFFFF] px-4 py-2 text-sm text-[#141413] transition hover:border-[#141413]"
              >
                <span className="text-base text-[#575651]">{skill.icon}</span>
                <span className="font-medium">{skill.name}</span>
                <span className="font-mono text-[10px] uppercase text-[#8A8880]">
                  {skill.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
