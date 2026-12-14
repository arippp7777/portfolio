"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      year: "November 2026 — Sekarang",
      role: "Maganghub Kemnaker — Bidang Pengadaan dan Teknologi Informasi",
      place: "PT Perkebunan Nusantara IV Regional III",
      type: "Internship",
      logo: "/logo/logo ptpn (1).png",
      desc: "Menjalankan program Maganghub Kemnaker pada Bidang Pengadaan dan Teknologi Informasi di PTPN IV Regional III, mendukung proses digitalisasi, pengembangan sistem aplikasi operasional, dan kebutuhan teknologi informasi perusahaan.",
    },
    {
      year: "Maret 2026 — Juli 2026",
      role: "Application and Information Technology Intern",
      place: "Dinas Komunikasi Informatika dan Statistik Provinsi Riau",
      type: "Internship",
      logo: "/logo/logo diskominfotik.png",
      desc: "Mendukung kegiatan pengembangan dan pengelolaan sistem informasi, dokumentasi digital, serta kebutuhan teknologi informasi di lingkungan instansi pemerintahan.",
    },
    {
      year: "Januari 2025 — Sekarang",
      role: "Tenaga Pengelola dan Penyusun Website",
      place: "Masjid Raya An-Nur Provinsi Riau",
      type: "Professional",
      logo: "/logo/logo bpmr annur.png",
      desc: "Mengembangkan dan memelihara aplikasi web full stack menggunakan Laravel dan React JS untuk layanan publik dan manajemen konten masjid.",
    },
    {
      year: "September 2025 — Januari 2026",
      role: "Corporate Secretary Intern",
      place: "Bank Riau Kepri Syariah — Pekanbaru Main Branch",
      type: "Internship",
      logo: "/logo/logo brk (1).png",
      desc: "Membantu Divisi Sekretariat Perusahaan dalam pengelolaan akun pengguna, dokumen resmi perusahaan, surat menyurat, serta pengelolaan dan pemeliharaan aplikasi internal perusahaan.",
    },
    {
      year: "2022 — 2026",
      role: "D4 Teknik Informatika (IPK 3,34)",
      place: "Politeknik Caltex Riau",
      type: "Education",
      logo: "/logo/logo pcr.png",
      desc: "Lulusan Sarjana Terapan (D4) Teknik Informatika dengan IPK 3,34, berfokus pada rekayasa perangkat lunak, pengembangan aplikasi web full stack, GIS, dan kecerdasan buatan.",
    },
  ];

  return (
    <section
      id="experience"
      className="border-t border-[#E6E4DC] bg-[#F7F6F2] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#78766E]">
              03 / Experience &amp; Education
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight text-[#141413] md:text-5xl">
              Perjalanan{" "}
              <span className="italic text-[#575651]">Profesional</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#575651]">
            Pengalaman kerja, magang di instansi pemerintahan, Badan Usaha Milik Negara (BUMN) dan perbankan,
            serta pendidikan formal di bidang Teknik Informatika.
          </p>
        </div>

        <div className="mt-14 divide-y divide-[#E6E4DC] border-y border-[#E6E4DC]">
          {experiences.map((item, index) => (
            <motion.div
              key={`${item.year}-${item.role}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="grid gap-4 py-8 transition-colors hover:bg-[#F1EFE8]/60 md:grid-cols-[0.85fr_1.15fr_1.4fr] md:gap-8 md:px-4"
            >
              <div>
                <p className="font-mono text-xs text-[#6E6C65]">{item.year}</p>
                <span className="mt-2 inline-block rounded-full border border-[#DDDAD0] bg-[#FFFFFF] px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#575651]">
                  {item.type}
                </span>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E6E4DC] bg-[#FFFFFF] p-1.5">
                  <Image
                    src={item.logo}
                    alt={item.place}
                    width={48}
                    height={48}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-[#141413]">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm text-[#575651]">{item.place}</p>
                </div>
              </div>

              <p className="text-sm leading-7 text-[#6E6C65]">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
