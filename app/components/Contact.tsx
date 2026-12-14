"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("ariifilhamm@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const contacts = [
    {
      title: "Email",
      value: "ariifilhamm@gmail.com",
      href: "mailto:ariifilhamm@gmail.com",
      icon: <Mail size={18} />,
    },
    {
      title: "WhatsApp",
      value: "+62 822-8202-5656",
      href: "https://wa.me/6282282025656",
      icon: <FaWhatsapp size={18} />,
    },
    {
      title: "Phone",
      value: "+62 822-8202-5656",
      href: "tel:+6282282025656",
      icon: <Phone size={18} />,
    },
    {
      title: "Location",
      value: "Pekanbaru, Indonesia",
      href: "#contact",
      icon: <MapPin size={18} />,
    },
  ];

  const socials = [
    {
      name: "GitHub",
      icon: <FaGithub />,
      href: "https://github.com/aripp666",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin />,
      href: "https://www.linkedin.com/in/muhammad-arif-ilham-73ba1a3b3/",
    },
    {
      name: "Instagram",
      icon: <FaInstagram />,
      href: "https://www.instagram.com/ariifilhamm",
    },
    {
      name: "WhatsApp",
      icon: <FaWhatsapp />,
      href: "https://wa.me/6282282025656",
    },
  ];

  return (
    <section
      id="contact"
      className="border-t border-[#E6E4DC] bg-[#F7F6F2] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#78766E]">
              07 / Contact
            </p>

            <h2 className="mt-4 font-serif text-4xl leading-[1.08] tracking-tight text-[#141413] sm:text-5xl md:text-6xl">
              Mari bangun project digital yang{" "}
              <span className="italic text-[#575651]">bermakna</span>.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#575651]">
              Terbuka untuk peluang kerja sama pembuatan website, sistem
              informasi, dashboard admin, POS, GIS, maupun kolaborasi project
              berbasis Laravel, React, dan Next.js.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="mailto:ariifilhamm@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-7 py-3.5 text-sm font-medium text-[#F7F6F2] transition hover:bg-[#2C2C2A]"
              >
                Kirim Email
                <ArrowUpRight size={16} />
              </a>

              <a
                href="https://wa.me/6282282025656"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4D1C7] bg-[#FFFFFF] px-7 py-3.5 text-sm font-medium text-[#141413] transition hover:border-[#141413]"
              >
                <FaWhatsapp size={16} />
                Chat WhatsApp
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-[#E6E4DC] px-5 py-3.5 text-xs font-medium text-[#575651] transition hover:border-[#141413] hover:text-[#141413]"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? "Copied" : "Copy Email"}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-3xl border border-[#E6E4DC] bg-[#FFFFFF] p-7 sm:p-9"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#78766E]">
              Direct Channels
            </p>

            <div className="mt-5 divide-y divide-[#F1EFE8]">
              {contacts.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  className="group flex items-center justify-between gap-4 py-4 transition"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F6F2] text-[#141413]">
                      {item.icon}
                    </span>
                    <div>
                      <p className="text-xs text-[#78766E]">{item.title}</p>
                      <p className="text-sm font-medium text-[#141413]">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-[#8A8880] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#141413]"
                  />
                </a>
              ))}
            </div>

            <div className="mt-8 border-t border-[#E6E4DC] pt-6">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#78766E]">
                Social Profiles
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {socials.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-[#E6E4DC] bg-[#F7F6F2] px-3 py-3 text-xs font-medium text-[#141413] transition hover:border-[#141413] hover:bg-[#141413] hover:text-[#F7F6F2]"
                  >
                    <span className="text-sm">{item.icon}</span>
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
