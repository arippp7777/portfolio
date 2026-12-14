"use client";

import { ArrowUp } from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

export default function Footer() {
  const links = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  const socials = [
    {
      label: "GitHub",
      icon: <FaGithub />,
      href: "https://github.com/aripp666",
    },
    {
      label: "LinkedIn",
      icon: <FaLinkedin />,
      href: "https://www.linkedin.com/in/muhammad-arif-ilham-73ba1a3b3/",
    },
    {
      label: "Instagram",
      icon: <FaInstagram />,
      href: "https://www.instagram.com/ariifilhamm",
    },
    {
      label: "WhatsApp",
      icon: <FaWhatsapp />,
      href: "https://wa.me/6282282025656",
    },
  ];

  return (
    <footer className="border-t border-[#E6E4DC] bg-[#F1EFE8]/60">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-3xl text-[#141413]">
              Muhammad Arif Ilham
            </p>
            <p className="mt-1 text-sm text-[#6E6C65]">
              Full Stack Developer — Pekanbaru, Indonesia
            </p>
          </div>

          <nav className="flex flex-wrap gap-6">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-medium uppercase tracking-[0.16em] text-[#575651] transition hover:text-[#141413]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-[#E6E4DC] pt-8 sm:flex-row">
          <p className="text-xs text-[#78766E]">
            © 2026 Muhammad Arif Ilham. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DDDAD0] bg-[#FFFFFF] text-sm text-[#575651] transition hover:border-[#141413] hover:text-[#141413]"
              >
                {social.icon}
              </a>
            ))}

            <a
              href="#"
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-[#141413] px-4 py-2 text-xs font-medium text-[#141413] transition hover:bg-[#141413] hover:text-[#F7F6F2]"
            >
              Top
              <ArrowUp size={13} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
