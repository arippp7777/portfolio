"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const menus = [
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Certification", href: "#certification", id: "certification" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = menus
        .map((menu) => document.getElementById(menu.id))
        .filter(Boolean) as HTMLElement[];

      const current = sections.find((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= 160 && rect.bottom >= 160;
      });

      if (current) setActive(current.id);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#E6E4DC] bg-[#F7F6F2]/90 backdrop-blur-md"
          : "bg-[#F7F6F2]/60 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="group flex items-baseline gap-2">
          <span className="font-serif text-2xl tracking-tight text-[#141413]">
            Arif Ilham
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-[#78766E] sm:inline">
            / Dev
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {menus.map((menu) => {
            const isActive = active === menu.id;
            return (
              <a
                key={menu.href}
                href={menu.href}
                className={`relative py-1 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? "text-[#141413]"
                    : "text-[#6E6C65] hover:text-[#141413]"
                }`}
              >
                {menu.label}
                {isActive && (
                  <motion.span
                    layoutId="editorialActiveNav"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#141413]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="/CV ARIF ILHAM NEW (1).pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4D1C7] px-4 py-2.5 text-xs font-medium tracking-wide text-[#141413] transition hover:border-[#141413] hover:bg-[#ECEAE2]"
          >
            Download CV
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-5 py-2.5 text-xs font-medium tracking-wide text-[#F7F6F2] transition hover:bg-[#2C2C2A]"
          >
            Let&apos;s Talk
            <ArrowUpRight size={14} />
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="inline-flex items-center justify-center rounded-full border border-[#D8D5CB] p-2.5 text-[#141413] transition hover:bg-[#ECEAE2] lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#E6E4DC] bg-[#F7F6F2] lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-5">
              {menus.map((menu) => (
                <a
                  key={menu.href}
                  href={menu.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                    active === menu.id
                      ? "bg-[#141413] text-[#F7F6F2]"
                      : "text-[#575651] hover:bg-[#ECEAE2] hover:text-[#141413]"
                  }`}
                >
                  {menu.label}
                </a>
              ))}

              <a
                href="/CV ARIF ILHAM NEW (1).pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full border border-[#141413] px-5 py-3 text-sm font-medium text-[#141413] transition hover:bg-[#141413] hover:text-[#F7F6F2]"
              >
                Download CV
                <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
