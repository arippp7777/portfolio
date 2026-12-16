"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Hero() {
  const socials = [
    { icon: FaGithub, label: "GitHub", href: "https://github.com/aripp666" },
    {
      icon: FaLinkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/muhammad-arif-ilham-73ba1a3b3/",
    },
    {
      icon: FaInstagram,
      label: "Instagram",
      href: "https://www.instagram.com/ariifilhamm",
    },
    {
      icon: FaWhatsapp,
      label: "WhatsApp",
      href: "https://wa.me/6282282025656",
    },
  ];

  return (
    <section className="relative mx-auto max-w-7xl px-6 pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="grid items-end gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#DDDAD0] bg-[#FFFFFF] px-4 py-1.5 text-xs font-medium text-[#575651]">
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            Available for Freelance &amp; Web Projects
          </div>

          <h1 className="font-serif text-5xl leading-[1.03] tracking-tight text-[#141413] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            Muhammad Arif{" "}
            <span className="italic text-[#575651]">Ilham</span>
          </h1>

          <p className="mt-5 font-mono text-xs uppercase tracking-[0.22em] text-[#78766E] sm:text-sm">
            Full Stack Developer — Pekanbaru, Indonesia
          </p>

          <p className="mt-7 max-w-xl text-base leading-8 text-[#575651] sm:text-lg">
            Saya merancang dan membangun aplikasi web dan mobile modern
            menggunakan Laravel, React JS, Inertia, Next.js, Flutter, Tailwind
            CSS, MySQL, PostgreSQL, REST API, GIS, serta sistem berbasis data
            untuk kebutuhan instansi, BUMN, dan bisnis.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-7 py-3.5 text-sm font-medium text-[#F7F6F2] transition hover:bg-[#2C2C2A]"
            >
              Lihat Selected Projects
              <ArrowUpRight size={16} />
            </a>

            <a
              href="/CV ARIF ILHAM NEW (1).pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4D1C7] bg-[#FFFFFF] px-7 py-3.5 text-sm font-medium text-[#141413] transition hover:border-[#141413] hover:bg-[#ECEAE2]"
            >
              <Download size={16} />
              Download CV
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4D1C7] bg-transparent px-7 py-3.5 text-sm font-medium text-[#141413] transition hover:border-[#141413] hover:bg-[#ECEAE2]"
            >
              Hubungi Saya
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6 border-t border-[#E6E4DC] pt-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#78766E]">
              Connect
            </span>
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DDDAD0] bg-[#FFFFFF] text-base text-[#575651] transition hover:border-[#141413] hover:text-[#141413]"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-md lg:ml-auto lg:mr-0"
        >
          <div className="overflow-hidden rounded-[1.75rem] border border-[#E6E4DC] bg-[#FFFFFF] p-3 shadow-[0_20px_50px_-24px_rgba(20,20,19,0.12)]">
            <div className="relative overflow-hidden rounded-[1.25rem] bg-[#ECEAE2]">
              <Image
                src="/profilee.jpeg"
                alt="Muhammad Arif Ilham"
                width={520}
                height={620}
                priority
                className="h-auto w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between px-2 pb-1 pt-4">
              <div>
                <p className="text-sm font-semibold text-[#141413]">
                  Muhammad Arif Ilham
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#6E6C65]">
                  <MapPin size={12} />
                  Pekanbaru, Riau
                </p>
              </div>
              <span className="rounded-full bg-[#F1EFE8] px-3 py-1 font-mono text-[11px] text-[#575651]">
                Full Stack
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
