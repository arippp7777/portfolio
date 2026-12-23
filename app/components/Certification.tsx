"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, Calendar, X } from "lucide-react";

type Category =
  | "Achievement"
  | "Certification"
  | "Internship"
  | "Development";

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  year: string;
  category: Category;
  image: string;
  description: string;
  verified: boolean;
  featured?: boolean;
  credential?: string;
}

const certificates: Certificate[] = [
  {
    id: 8,
    title: "Sertifikat Kompetensi BNSP — Programmer",
    issuer: "BNSP — LSP P-1 Politeknik Caltex Riau",
    year: "2026",
    category: "Certification",
    image: "/certificates/BNSP.jpg",
    verified: true,
    featured: true,
    credential: "No. Reg. APK 564 00051 2026",
    description:
      "National Certificate of Competence in Software Development (Qualification: Programmer), issued by Badan Nasional Sertifikasi Profesi (BNSP) via LSP P-1 Politeknik Caltex Riau (valid for 3 years).",
  },
  {
    id: 1,
    title: "Best Project Mobile",
    issuer: "JTI Expo 2025",
    year: "2025",
    category: "Achievement",
    image: "/certificates/Best-Mobile.png",
    verified: true,
    featured: true,
    description:
      "Best Mobile Project Award for innovative mobile application.",
  },
  {
    id: 2,
    title: "CCNAv7 Introduction to Networks",
    issuer: "Cisco Networking Academy",
    year: "2024",
    category: "Certification",
    image: "/certificates/CCNA-INT.png",
    verified: true,
    credential: "Cisco",
    description:
      "Networking fundamentals, IPv4, IPv6, routing, switching and subnetting.",
  },
  {
    id: 3,
    title: "CCNAv7 SRWE",
    issuer: "Cisco Networking Academy",
    year: "2024",
    category: "Certification",
    image: "/certificates/CCNA-SW.png",
    verified: true,
    credential: "Cisco",
    description:
      "Switching, Routing and Wireless Essentials certification.",
  },
  {
    id: 4,
    title: "MTCNA",
    issuer: "MikroTik",
    year: "2024",
    category: "Certification",
    image: "/certificates/MTCNA.png",
    verified: true,
    credential: "MTCNA",
    description: "MikroTik Certified Network Associate.",
  },
  {
    id: 5,
    title: "Internship",
    issuer: "Bank Riau Kepri Syariah",
    year: "2026",
    category: "Internship",
    image: "/certificates/serti-brk.png",
    verified: true,
    description:
      "Internship at the Corporate Secretariat Division, Bank Riau Kepri Syariah, Pekanbaru Main Branch.",
  },
  {
    id: 6,
    title: "Career Development Program",
    issuer: "Professional Career",
    year: "2026",
    category: "Development",
    image: "/certificates/SCC.png",
    verified: true,
    description: "Public Speaking for Professional Career.",
  },
  {
    id: 7,
    title: "Sekolah Pasar Modal",
    issuer: "Bursa Efek Indonesia (BEI)",
    year: "2026",
    category: "Development",
    image: "/certificates/BEI-SPM.jpeg",
    verified: true,
    credential: "Sekolah Pasar Modal",
    description:
      "Successfully completed the Sekolah Pasar Modal program organized by the Indonesia Stock Exchange (BEI), covering fundamental knowledge of capital markets, stock investing, and financial literacy.",
  },
];

const filters: ("All" | Category)[] = [
  "All",
  "Achievement",
  "Certification",
  "Internship",
  "Development",
];

export default function Certification() {
  const [selected, setSelected] = useState<Certificate | null>(null);
  const [filter, setFilter] = useState<"All" | Category>("All");

  const filtered = useMemo(() => {
    if (filter === "All") return certificates;
    return certificates.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <section
      id="certification"
      className="border-t border-[#E6E4DC] bg-[#F1EFE8]/50 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#78766E]">
              04 / Certifications &amp; Awards
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight text-[#141413] md:text-5xl">
              Recognition &amp;{" "}
              <span className="italic text-[#575651]">Credentials</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                  filter === item
                    ? "bg-[#141413] text-[#F7F6F2]"
                    : "border border-[#DDDAD0] bg-[#FFFFFF] text-[#575651] hover:border-[#141413] hover:text-[#141413]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((certificate, index) => (
            <motion.article
              key={certificate.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              onClick={() => setSelected(certificate)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E6E4DC] bg-[#FFFFFF] transition hover:border-[#141413]"
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b border-[#E6E4DC] bg-[#F7F6F2] p-2">
                <Image
                  src={certificate.image}
                  alt={certificate.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-contain p-2 transition duration-500 group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#78766E]">
                      {certificate.category}
                    </span>
                    <span className="font-mono text-xs text-[#78766E]">
                      {certificate.year}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#141413]">
                    {certificate.title}
                  </h3>

                  <p className="mt-1 text-sm text-[#575651]">
                    {certificate.issuer}
                  </p>

                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#6E6C65]">
                    {certificate.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#F1EFE8] pt-4 text-xs font-medium text-[#141413]">
                  <span className="inline-flex items-center gap-1.5 text-emerald-700">
                    <BadgeCheck size={14} />
                    Verified
                  </span>
                  <span className="inline-flex items-center gap-1 transition group-hover:translate-x-0.5">
                    View
                    <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <AnimatePresence>
          {selected && (
            <motion.div
              className="fixed inset-0 z-[999] flex items-center justify-center bg-[#141413]/70 p-4 backdrop-blur-sm sm:p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 16 }}
                transition={{ duration: 0.25 }}
                onClick={(e) => e.stopPropagation()}
                className="relative grid max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[#E6E4DC] bg-[#F7F6F2] lg:grid-cols-2"
              >
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Close modal"
                  className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#DDDAD0] bg-[#FFFFFF] text-[#141413] transition hover:bg-[#141413] hover:text-[#F7F6F2]"
                >
                  <X size={16} />
                </button>

                <div className="relative min-h-[280px] bg-[#ECEAE2] lg:min-h-[460px]">
                  <Image
                    src={selected.image}
                    alt={selected.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain p-4"
                  />
                </div>

                <div className="flex flex-col justify-between p-7 sm:p-10">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#78766E]">
                      {selected.category}
                    </span>

                    <h3 className="mt-3 font-serif text-3xl text-[#141413] sm:text-4xl">
                      {selected.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#575651]">
                      {selected.description}
                    </p>

                    <div className="mt-8 space-y-3 border-t border-[#E6E4DC] pt-6 text-sm text-[#45443F]">
                      <div className="flex items-center gap-3">
                        <BadgeCheck size={16} className="text-[#141413]" />
                        <span>{selected.issuer}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Calendar size={16} className="text-[#141413]" />
                        <span>{selected.year}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
