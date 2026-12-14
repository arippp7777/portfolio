"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Calendar, MapPin, X } from "lucide-react";

type GalleryCategory =
  | "Competition"
  | "Internship"
  | "Certification"
  | "Projects"
  | "Campus";

interface GalleryItem {
  id: number;
  title: string;
  location: string;
  date: string;
  category: GalleryCategory;
  image: string;
  description: string;
  featured?: boolean;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "Website Presentation",
    location: "Masjid Raya An-Nur",
    date: "2025",
    category: "Projects",
    image: "/gallery/annur-presentation.jpeg",
    description:
      "Presenting the development progress of the official Masjid Raya An-Nur website to the management team for evaluation and feature discussion.",
  },
  {
    id: 2,
    title: "Development Meeting",
    location: "Masjid Raya An-Nur",
    date: "2025",
    category: "Projects",
    image: "/gallery/annur-meeting.jpeg",
    description:
      "Technical discussion with the development team during the implementation of the Masjid Raya An-Nur website project.",
  },
  {
    id: 3,
    title: "Project Discussion",
    location: "Bank Riau Kepri Syariah",
    date: "2025",
    category: "Internship",
    image: "/gallery/brk-discussion.jpeg",
    description:
      "Collaborating with mentors and the development team to discuss project progress, implementation strategies, and technical solutions during my internship at Bank Riau Kepri Syariah.",
  },
  {
    id: 4,
    title: "Internship Completion with Mentor",
    location: "Diskominfotik Provinsi Riau",
    date: "2026",
    category: "Internship",
    image: "/gallery/diskominfotik.jpeg",
    description:
      "Documentation moment with my mentor at Diskominfotik Provinsi Riau upon completing my 6-month internship program.",
  },
];

const filters: ("All" | GalleryCategory)[] = ["All", "Projects", "Internship"];

export default function Gallery() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [filter, setFilter] = useState<"All" | GalleryCategory>("All");

  const filteredGallery = useMemo(() => {
    if (filter === "All") return galleryItems;
    return galleryItems.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <section
      id="gallery"
      className="border-t border-[#E6E4DC] bg-[#F1EFE8]/50 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#78766E]">
              06 / Documentation
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight text-[#141413] md:text-5xl">
              Moments &amp;{" "}
              <span className="italic text-[#575651]">Gallery</span>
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

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {filteredGallery.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              onClick={() => setSelected(item)}
              className="group cursor-pointer overflow-hidden rounded-2xl border border-[#E6E4DC] bg-[#FFFFFF] transition hover:border-[#141413]"
            >
              <div className="relative flex items-center justify-center overflow-hidden bg-[#F7F6F2]">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={1200}
                  height={800}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="h-auto w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[#78766E]">
                  <span>{item.category}</span>
                  <span>{item.date}</span>
                </div>

                <h3 className="mt-2.5 font-serif text-2xl text-[#141413]">
                  {item.title}
                </h3>

                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#6E6C65]">
                  <MapPin size={12} />
                  {item.location}
                </p>

                <p className="mt-3 text-sm leading-7 text-[#575651]">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <AnimatePresence>
          {selected && (
            <motion.div
              className="fixed inset-0 z-[999] flex items-center justify-center bg-[#141413]/75 p-4 backdrop-blur-sm sm:p-6"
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
                className="relative grid max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[#E6E4DC] bg-[#F7F6F2] lg:grid-cols-[1.2fr_0.8fr]"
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
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-contain p-3"
                  />
                </div>

                <div className="flex flex-col justify-between p-7 sm:p-10">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#78766E]">
                      {selected.category}
                    </span>
                    <h3 className="mt-3 font-serif text-3xl text-[#141413]">
                      {selected.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-[#575651]">
                      {selected.description}
                    </p>
                  </div>

                  <div className="mt-8 space-y-2.5 border-t border-[#E6E4DC] pt-6 text-sm text-[#45443F]">
                    <p className="flex items-center gap-2.5">
                      <MapPin size={15} />
                      {selected.location}
                    </p>
                    <p className="flex items-center gap-2.5">
                      <Calendar size={15} />
                      {selected.date}
                    </p>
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
