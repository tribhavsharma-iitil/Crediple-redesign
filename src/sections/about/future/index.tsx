"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { aboutContent, aboutColors } from "@/content/about";
import { homeTitleAccentStyle } from "@/content/home";
import { useTheme } from "@/context/ThemeContext";
import { HomeReveal, HomeItem } from "@/components/home/HomeReveal";
import { homeFadeUp } from "@/lib/animations";
import { useHomeMotion } from "@/hooks/useHomeMotion";

const { future } = aboutContent;
const C = aboutColors;

export default function AboutFuture() {
  const { isDark } = useTheme();
  const { stagger, viewport } = useHomeMotion();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="future"
      className="relative section-py overflow-hidden"
      style={{ background: isDark ? C.bg : "#FFFFFF" }}
    >
      <div className="w-full max-w-[1260px] mx-auto px-4 text-center sm:px-6">
        <HomeReveal className="md:text-center text-left" variants={homeFadeUp}>
          <h2
            className="font-heading mb-3 text-3xl font-black tracking-tight sm:text-4xl md:text-5xl lg:text-6xl mb-4 text-align-center md:max-w-2xl md:mx-auto"
            style={{ color: isDark ? '#ffffff' : "#0F172A" }}
          >
            {future.titleBefore}{" "}
            <span style={homeTitleAccentStyle}>{future.titleAccent}</span>
          </h2>

          <p
            className="mx-auto max-w-2xl text-sm md:text-[15px] leading-relaxed mb-10 sm:mb-12 font-jakarta font-medium"
            style={{ color: isDark ? '#ffffff' : "#64748B" }}
          >
            {future.body}
          </p>
        </HomeReveal>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mb-10 grid grid-cols-1 items-start gap-4 sm:mb-12 sm:gap-6 lg:grid-cols-4"
        >
          {future.items.map((item, i) => (
            <HomeItem
              key={item.title}
              variants={homeFadeUp}
              className={i % 2 === 1 ? "lg:mt-8 lg:mt-14" : ""}
            >
              <div
                className="relative lg:py-12 py-8 px-4 text-left"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  border: "1.8px solid transparent",
                  background: isDark ? "#FFFFFF0A" : "#FBFBFB",
                }}
              >
                <div
                  className="pointer-events-none absolute inset-[-1px]"
                  style={{
                    border: "1.8px solid",
                    borderColor: isDark ? "#232323" : "#E2E8F0",
                    opacity: hoveredIndex === i ? 0 : 1,
                    transition: "opacity 0.7s ease",
                  }}
                />
                <div
                  className="pointer-events-none absolute inset-[-1px]"
                  style={{
                    border: "1.8px solid",
                    borderImage: isDark
                      ? "linear-gradient(34.78deg, #232323 0%, #0047AB 100%) 1"
                      : "linear-gradient(34.78deg, rgba(251, 251, 251, 0.5) 0%, rgba(0, 71, 171, 0.5) 100%) 1",
                    opacity: hoveredIndex === i ? 1 : 0,
                    transition: "opacity 0.7s ease",
                  }}
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: isDark ? "#0047AB14" : "#e7edf5",
                    opacity: hoveredIndex === i ? 1 : 0,
                    transition: "opacity 0.7s ease",
                  }}
                />
                <p
                  className="relative font-black tracking-tight lg:text-5xl text-2xl mb-8 font-heading !font-normal"
                  style={{ color: isDark ? '#ffffff' : '#232323' }}
                >
                  {item.stat}
                </p>
                <p
                  className="relative font-heading mb-4 mt-6 text-3xl font-black tracking-tight font-jakarta"
                  style={{ color: isDark ? '#ffffff' : '#232323' }}
                >
                  {item.title.split(" ")[0]}
                  <br />
                  {item.title.split(" ").slice(1).join(" ")}
                </p>
                <p
                  className="relative text-md leading-relaxed"
                  style={{ color: isDark ? '#FFFFFFCC' : "#454545" }}
                >
                  {item.desc}
                </p>
              </div>
            </HomeItem>
          ))}
        </motion.div>

        <HomeReveal variants={homeFadeUp}>
          <Link
            href={future.primaryCta.href}
            className="inline-flex h-10 items-center justify-center px-6 text-sm font-semibold text-white no-underline transition-opacity hover:opacity-90"
            style={{ background: "#0047AB" }}
          >
            {future.primaryCta.label}
          </Link>
        </HomeReveal>
      </div>
    </section>
  );
}
