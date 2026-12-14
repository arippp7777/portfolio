"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";

export default function Stats() {
  const stats = [
    {
      value: 15,
      suffix: "+",
      label: "Project Portfolio",
      sub: "Web, GIS, AI & Mobile",
    },
    {
      value: 4,
      suffix: "+",
      label: "Professional Experience",
      sub: "BUMN, Government & Banking",
    },
    {
      value: 1,
      suffix: "st",
      label: "JTI Expo Champion",
      sub: "Best Mobile App 2024",
    },
    {
      value: 100,
      suffix: "%",
      label: "End-to-End Delivery",
      sub: "Frontend to Deployment",
    },
  ];

  return (
    <section className="border-y border-[#E6E4DC] bg-[#F1EFE8]/60">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid divide-y divide-[#E6E4DC] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {stats.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="py-10 sm:px-6 lg:px-8"
            >
              <p className="font-serif text-5xl tracking-tight text-[#141413] md:text-6xl">
                <CountUp
                  end={item.value}
                  duration={2}
                  enableScrollSpy
                  scrollSpyOnce
                />
                {item.suffix}
              </p>
              <p className="mt-3 text-sm font-semibold text-[#141413]">
                {item.label}
              </p>
              <p className="mt-1 text-xs text-[#6E6C65]">{item.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
