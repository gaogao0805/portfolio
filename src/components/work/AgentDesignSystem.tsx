"use client";

import { motion } from "motion/react";
import type { Locale } from "@/i18n/config";

/**
 * 「就绪」设计规范：提取自 frontend-app-demo「在线简历 / 公司详情页」的设计系统。
 */

const SYSTEM_FONT =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Arial, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif";

const PRIMARY = "#008B68";
const PRIMARY_ACTIVE = "#02A87E";
const PRIMARY_SOFT = "#6FCDAE";
const PRIMARY_BG_LIGHT = "#EBFAF5";
const TEXT_SECONDARY = "#7B838D";
const TEXT_TERTIARY = "#BBC1C9";

/* ---------------- 数据 ---------------- */

const NEUTRALS = [
  "#FFFFFF", "#FBFBFB", "#F4F4F4", "#F1F2F4", "#DDE2E8",
  TEXT_TERTIARY, "rgba(0,0,0,0.5)", TEXT_SECONDARY, "#3A3C3C", "#000000",
];
const ACCENTS = ["#D1FFF0", "#8FEACC", PRIMARY_SOFT, PRIMARY_ACTIVE];

function Palette() {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_2fr] bg-white text-[clamp(12px,1vw,18px)] font-medium leading-none text-black md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(96px,10%)_22%]">
      <div className="col-span-2 grid min-h-32 grid-cols-2">
        <div className="flex flex-col justify-between p-4" style={{ backgroundColor: PRIMARY_BG_LIGHT }}>
          <strong lang="en" className="text-[1.15em]">Primary</strong>
          <span>{PRIMARY_BG_LIGHT}</span>
        </div>
        <div className="flex items-end p-4 text-white" style={{ backgroundColor: PRIMARY }}>
          {PRIMARY}
        </div>
      </div>
      <div className="grid auto-rows-fr text-center text-[.95em]">
        {NEUTRALS.map(color => (
          <span
            key={color}
            className="grid min-h-[1.75em] place-items-center"
            style={{
              backgroundColor: color,
              color: color === "#000000" || color === "#3A3C3C" ? "white" : "#111",
            }}
          >
            {color.startsWith("rgba") ? "#000000 50%" : color}
          </span>
        ))}
      </div>
      <div className="relative flex">
        <strong lang="en" className="absolute left-4 top-4 text-[1.15em]">Secondary</strong>
        {ACCENTS.map(color => (
          <span key={color} className="flex flex-1 items-center justify-end pb-4 [writing-mode:vertical-rl]" style={{ backgroundColor: color }}>
            {color}
          </span>
        ))}
      </div>
    </div>
  );
}

export function AgentDesignSystem({ locale, editorial }: { locale: Locale; editorial?: boolean }) {
  const isZh = locale === "zh";
  return (
    <section data-nav-theme="light" className="theme-light" style={{ backgroundColor: editorial ? undefined : "#F1F2F3" }}>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-24" style={{ fontFamily: SYSTEM_FONT }}>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="ready-heading display text-3xl leading-[1.15] sm:text-5xl"
        >
          {isZh ? "色彩规范" : "Color palette"}
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8"
        >
          <Palette />
        </motion.div>
      </div>
    </section>
  );
}
