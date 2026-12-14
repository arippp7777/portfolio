"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type DeviceType = "desktop" | "mobile";

interface Project {
  title: string;
  category: string;
  device: DeviceType;
  desc: string;
  stack: string[];
  image: string;
  badges?: string[];
}

const projects: Project[] = [
  {
    title: "Website Masjid Raya An-Nur Provinsi Riau",
    category: "Web Development",
    device: "desktop",
    desc: "Pengembangan website resmi Masjid Raya An-Nur Provinsi Riau untuk menyajikan informasi profil, layanan, berita, kegiatan, kajian, galeri, dan fasilitas masjid kepada masyarakat.",
    stack: ["Laravel", "React JS", "Inertia JS", "MySQL", "Tailwind CSS"],
    image: "/ProjectNew/13.png",
    badges: ["Government Project"],
  },
  {
    title: "Reengineering Website Diskominfotik Provinsi Riau",
    category: "Government Digital Service",
    device: "desktop",
    desc: "Reengineering dan modernisasi website resmi Diskominfotik Provinsi Riau dengan pembaruan tampilan publik, pengelolaan konten, dokumen publik, berita, galeri, video, PPID, dan layanan digital yang responsif.",
    stack: ["Laravel 12", "React JS", "Inertia JS", "Tailwind CSS", "MySQL"],
    image: "/ProjectNew/22.png",
    badges: ["Government Project"],
  },
  {
    title: "Integrated Spraying Management System (I-SMS) PTPN IV PalmCo",
    category: "Enterprise GIS & Mobile",
    device: "desktop",
    desc: "Sistem manajemen operasional terintegrasi penyemprotan piringan, pasar pikul, dan spotting anakan kayu berbasis presisi GIS, telemetri jalur semprot RTK, kalkulasi dosis herbisida, serta audit K3 lapangan untuk PTPN IV Regional III Riau.",
    stack: ["Laravel", "React JS", "GIS", "Mobile App", "MySQL"],
    image: "/ProjectNew/10.png",
    badges: ["GIS Application"],
  },
  {
    title: "Sistem Prestasi Mahasiswa",
    category: "Information System",
    device: "desktop",
    desc: "Sistem pencatatan dan pengelolaan prestasi mahasiswa berbasis arsitektur MVC.",
    stack: ["MVC", "Web App", "Database"],
    image: "/ProjectNew/21.png",
  },
  {
    title: "Apotek Spotter",
    category: "GIS Application",
    device: "desktop",
    desc: "Aplikasi pemetaan lokasi apotek menggunakan GIS OpenLayers dan React JS dengan fitur pencarian dan informasi lokasi.",
    stack: ["React JS", "OpenLayers", "GIS"],
    image: "/ProjectNew/19.png",
    badges: ["GIS Application"],
  },
  {
    title: "Mobile CafeeApp",
    category: "Mobile App",
    device: "mobile",
    desc: "Aplikasi mobile berbasis Android untuk pemesanan dan manajemen operasional kafe.",
    stack: ["Android", "Mobile App", "UI/UX"],
    image: "/ProjectNew/23.png",
    badges: ["Mobile Application", "Award Winning"],
  },
  {
    title: "Website Company Profile PT Putri Kharisma Jaya Dumai",
    category: "Corporate Website",
    device: "desktop",
    desc: "Website resmi perusahaan konstruksi sipil dan jasa kontraktor PT Putri Kharisma Jaya Dumai untuk menampilkan profil perusahaan, layanan konstruksi gedung, fasilitas industri, jalan, dan konsultasi proyek.",
    stack: ["Next.js", "React JS", "Tailwind CSS"],
    image: "/ProjectNew/14.png",
  },
  {
    title: "SIMPRAK — Sistem Manajemen Peminjaman Ruangan",
    category: "Information System",
    device: "desktop",
    desc: "Platform digital terpadu untuk manajemen peminjaman ruangan dengan fitur booking ruangan real-time, approval digital berjenjang, monitoring jadwal interaktif, serta laporan dan analitik lengkap.",
    stack: ["Laravel", "React JS", "Tailwind CSS", "MySQL"],
    image: "/ProjectNew/16.png",
  },
  {
    title: "Website Pondok Pesantren Darul Hadits Al-Aidarusyiah",
    category: "Web Development",
    device: "desktop",
    desc: "Website resmi Pondok Pesantren Darul Hadits Al-Aidarusyiah di Kampar, Riau yang menyajikan informasi profil pesantren, program pendidikan, berita, informasi akademik, dan pendaftaran PPDB online.",
    stack: ["Laravel", "React JS", "Tailwind CSS", "MySQL"],
    image: "/ProjectNew/17.png",
  },
  {
    title: "ABHYDRO FARM — Aplikasi Manajemen Keuangan",
    category: "Mobile App",
    device: "mobile",
    desc: "Aplikasi manajemen keuangan untuk ABHYDRO FARM dengan dashboard pemantauan pemasukan harian, mingguan, bulanan, total pengeluaran, saldo bersih, dan pencatatan jumlah transaksi.",
    stack: ["Mobile App", "React JS", "Tailwind CSS"],
    image: "/ProjectNew/24.png",
    badges: ["Mobile Application"],
  },
  {
    title: "Text Summarization Raja Ampat",
    category: "AI NLP Project",
    device: "desktop",
    desc: "Sistem peringkasan opini publik dari Twitter dan YouTube menggunakan model Seq2Seq dengan antarmuka React JS.",
    stack: ["Python", "Seq2Seq", "NLP", "React JS"],
    image: "/ProjectNew/11.png",
    badges: ["AI Project"],
  },
  {
    title: "Desain Web Aplikasi Pembelian Saham Investasi",
    category: "UI Web Design",
    device: "desktop",
    desc: "Perancangan antarmuka web aplikasi pembelian saham investasi PT Bank Riau Kepri Syariah menggunakan React JS.",
    stack: ["React JS", "UI Design", "Frontend"],
    image: "/ProjectNew/18.png",
    badges: ["Banking System"],
  },
  {
    title: "Sistem TJSL dan CSR",
    category: "Internal System",
    device: "desktop",
    desc: "Website internal PT Bank Riau Kepri Syariah untuk pengelolaan Tanggung Jawab Sosial dan Lingkungan serta CSR.",
    stack: ["Laravel", "React JS", "Inertia JS", "MySQL"],
    image: "/ProjectNew/20.png",
    badges: ["Banking System"],
  },
  {
    title: "Website Corporate Event PT Bank Riau Kepri Syariah",
    category: "Corporate Website",
    device: "desktop",
    desc: "Website corporate event pada shared hosting menggunakan Laravel, React, dan Inertia sebagai Full Stack Developer.",
    stack: ["Laravel", "React JS", "Inertia JS", "Shared Hosting"],
    image: "/ProjectNew/15.png",
    badges: ["Banking System"],
  },
  {
    title: "Bintang Raga Gym Management & POS System",
    category: "POS System",
    device: "desktop",
    desc: "Sistem manajemen gym dan kasir berbasis Laravel 10, React JS, Inertia, Tailwind CSS, dan MySQL dengan fitur member, membership, private trainer, produk, laporan, stok, notifikasi otomatis, dashboard owner dan kasir, serta PWA.",
    stack: [
      "Laravel 10",
      "React JS",
      "Inertia JS",
      "Tailwind CSS",
      "MySQL",
      "PWA",
    ],
    image: "/ProjectNew/12.png",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-[#E6E4DC] bg-[#F7F6F2] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#78766E]">
              05 / Selected Works
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight text-[#141413] md:text-5xl">
              Project <span className="italic text-[#575651]">Portfolio</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#575651]">
            Kumpulan project yang telah saya kembangkan sebagai Full Stack
            Developer — mulai dari website pemerintahan, sistem perbankan, GIS,
            AI, hingga aplikasi manajemen dan mobile.
          </p>
        </div>

        <div className="mt-16 divide-y divide-[#E6E4DC] border-t border-[#E6E4DC]">
          {projects.map((project, index) => {
            const isMobile = project.device === "mobile";
            const number = String(index + 1).padStart(2, "0");

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55 }}
                className="grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-12 lg:gap-14 lg:py-20"
              >
                <div
                  className={`lg:col-span-5 ${
                    index % 2 === 0 ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-[#78766E]">
                      {number}
                    </span>
                    <span className="text-[#D4D1C7]">/</span>
                    <span className="font-mono text-xs uppercase tracking-wider text-[#575651]">
                      {project.category}
                    </span>
                    {project.badges?.map((badge) => (
                      <span
                        key={`${project.title}-${badge}`}
                        className="rounded-full border border-[#DDDAD0] bg-[#FFFFFF] px-3 py-0.5 text-[11px] font-medium text-[#45443F]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  <h3 className="mt-4 font-serif text-3xl leading-[1.15] tracking-tight text-[#141413] sm:text-4xl">
                    {project.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#575651] sm:text-base sm:leading-8">
                    {project.desc}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={`${project.title}-${item}`}
                        className="rounded-full border border-[#E6E4DC] bg-[#FFFFFF] px-3.5 py-1 text-xs font-medium text-[#45443F]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={`flex items-center justify-center lg:col-span-7 ${
                    index % 2 === 0 ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div
                    className={`relative w-full ${
                      isMobile ? "max-w-[280px] sm:max-w-[320px]" : ""
                    }`}
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={1600}
                      height={1200}
                      sizes={
                        isMobile
                          ? "(max-width: 768px) 280px, 320px"
                          : "(max-width: 1024px) 100vw, 55vw"
                      }
                      className="h-auto w-full object-contain transition-transform duration-500 hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
