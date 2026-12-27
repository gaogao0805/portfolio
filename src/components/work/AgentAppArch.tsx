"use client";

import styles from "./AgentAppArch.module.css";
import { createContext, useContext, useState } from "react";
import { motion } from "motion/react";
import type { Locale } from "@/i18n/config";

const SYSTEM_FONT =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Arial, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif";

const PRIMARY = "#008B68";
const PRIMARY_ACTIVE = "#02A87E";
const PRIMARY_SOFT = "#6FCDAE";

/* ================= ⓪ 背景引子：现状 ================= */

function BeatBackground({ isZh }: { isZh: boolean }) {
  return (
    <section
      data-nav-theme="dark"
      className="relative overflow-hidden"
      style={{ fontFamily: SYSTEM_FONT }}
    >
      {/* 全幅真实照片背景（Unsplash 握手图，暗化处理托住白字） */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/hiring-handshake.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/55" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4 py-24 text-center sm:px-8 sm:py-36">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs uppercase tracking-[0.3em] text-white/60"
        >
          {isZh ? "Background · 现状" : "Background"}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className="mx-auto mt-5 max-w-3xl text-3xl font-bold leading-snug text-white sm:text-5xl sm:leading-snug"
        >
          {isZh ? (
            <>
              首先，来分析一下
              <br />
              求职和招聘的<span style={{ color: PRIMARY_SOFT }}>现状</span>。
            </>
          ) : (
            <>
              First, let&apos;s look at
              <br />
              the <span style={{ color: PRIMARY_SOFT }}>reality</span> of hiring today.
            </>
          )}
        </motion.p>
      </div>
    </section>
  );
}

/* ================= ⓪ 现状信息图：流水线 + 痛点弹幕 ================= */


/** 痛点吐槽（C 端求职 + B 端招聘混杂）[文案, 表情, 色调] */
const VOICE_ROWS: [string, string, "dark" | "mint"][][] = [
  [
    ["投了 50 份简历，0 回复", "😮‍💨", "dark"],
    ["每天要看 300 份简历", "😵‍💫", "mint"],
    ["岗位要求全匹配，就是不回", "😤", "dark"],
    ["发了岗位两周没人投", "🥲", "mint"],
    ["到底谁在看我简历？", "🫠", "dark"],
  ],
  [
    ["已读不回，心态崩了", "😩", "mint"],
    ["合适的候选人到底在哪", "🧐", "dark"],
    ["海投一时爽，已读火葬场", "😅", "dark"],
    ["简历水分太大不敢信", "🙄", "mint"],
    ["约好的面试又爽约了", "😮‍💨", "dark"],
  ],
  [
    ["简历写得再好也没人看", "😢", "mint"],
    ["筛简历筛到凌晨", "🥱", "dark"],
    ["想要的工作和我不匹配", "🫠", "mint"],
    ["HR 和我想的根本不是一回事", "😤", "dark"],
  ],
];

/** 弹幕行：无缝横向滚动，偶数行反向；左右边缘渐隐不截断 */
function DanmakuRow({ items, duration, reverse }: { items: [string, string, "dark" | "mint"][]; duration: number; reverse?: boolean }) {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div
      className="overflow-hidden py-1.5"
      style={{
        maskImage: "linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)",
      }}
    >
      <motion.div
        className="flex w-max items-center gap-4 pr-4 motion-reduce:transform-none!"
        animate={{ x: reverse ? ["-25%", "0%"] : ["0%", "-25%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        {row.map(([text, emoji, tone], i) => (
          <span key={i} aria-hidden={i >= items.length} className="flex items-center gap-2">
            <span
              className="whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium"
              style={
                tone === "dark"
                  ? { backgroundColor: "#2A2C2C", color: "#FFFFFF" }
                  : { backgroundColor: "#8FEACC", color: "#1a1a1a" }
              }
            >
              {text}
            </span>
            <span className="text-[22px] leading-none">{emoji}</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function BeatStatus({ isZh }: { isZh: boolean }) {
  return (
    <section
      data-nav-theme="light"
      className="theme-light relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #E9F8F1 0%, #F6FCF9 60%, #FFFFFF 100%)", fontFamily: SYSTEM_FONT }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40"
        style={{
          backgroundImage: "radial-gradient(rgba(111,205,174,0.4) 1.2px, transparent 1.2px)",
          backgroundSize: "14px 14px",
          maskImage: "linear-gradient(180deg, black, transparent)",
          WebkitMaskImage: "linear-gradient(180deg, black, transparent)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
        {/* 标题 */}
        <motion.div
          className="case-copy"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[11px] font-bold uppercase tracking-[2px]" style={{ color: PRIMARY_ACTIVE }}>
            JOB HUNT PIPELINE
          </p>
          <h2 className="display mt-2 text-3xl leading-[1.15] sm:text-5xl">
            {isZh ? "求职招聘，就像一条流水线" : "Hiring works like a pipeline"}
          </h2>
        </motion.div>

        {/* 痛点弹幕（全宽滚动） */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="-mx-4 mt-12 sm:-mx-8"
        >
          <DanmakuRow items={VOICE_ROWS[0]} duration={42} />
          <DanmakuRow items={VOICE_ROWS[1]} duration={52} reverse />
          <DanmakuRow items={VOICE_ROWS[2]} duration={46} />
        </motion.div>

        {/* 反转总结 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="case-copy mt-14"
        >
          <p className="max-w-none text-[20px] font-bold leading-snug text-[#1a1a1a] sm:text-[26px]">
            {isZh
              ? "从表面看，求职招聘难无非是 简历不够亮眼、竞争太激烈、渠道不够多……"
              : "On the surface, hiring feels hard because of weak resumes, fierce competition, too few channels…"}
          </p>
          <p className="mt-3 text-[13px]" style={{ color: "#656D76" }}>
            {isZh ? "但实际问题可能在于：[匹配的方式错了]" : "But the real problem may be: [the way we match is wrong]"}
          </p>
          <p className="mt-1 text-[13px]" style={{ color: "#656D76" }}>
            {isZh ? "专业的事，就让专业的人去干" : "Leave professional work to the professionals"}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ================= ① 深色过渡页 ================= */

const EN_VOICES: typeof VOICE_ROWS = [
  [
    ["50 applications, no replies", "😮‍💨", "dark"],
    ["300 résumés to read today", "😵‍💫", "mint"],
    ["I meet every requirement. Still nothing.", "😤", "dark"],
    ["Two weeks, no applicants", "🥲", "mint"],
    ["Who’s reading my résumé?", "🫠", "dark"],
  ],
  [
    ["Left on read again", "😩", "mint"],
    ["Where are the right candidates?", "🧐", "dark"],
    ["All those applications and nothing back", "😅", "dark"],
    ["How much of this résumé can I trust?", "🙄", "mint"],
    ["Another interview no-show", "😮‍💨", "dark"],
  ],
];

export function AgentMatchIntro({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const rows = isZh ? VOICE_ROWS : EN_VOICES;
  return (
    <div className={styles.intro}>
      <div className={styles.voices}>
        <DanmakuRow items={rows[0]} duration={42} />
        <DanmakuRow items={rows[1]} duration={52} reverse />
      </div>
      <BeatIntro isZh={isZh} />
    </div>
  );
}

function BeatIntro({ isZh }: { isZh: boolean }) {
  return (
    <section
      data-nav-theme="dark"
      className="relative overflow-hidden"
      style={{ fontFamily: SYSTEM_FONT }}
    >
      {/* 全幅真实照片背景（Unsplash 手机图，暗化处理托住白字） */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/app-two-worlds.jpg"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/60" aria-hidden />
      <div className="relative mx-auto max-w-6xl py-16 text-center sm:py-36">
        <p
          className="mx-auto max-w-3xl text-[clamp(20px,6vw,30px)] font-bold leading-snug text-white sm:text-5xl sm:leading-snug"
        >
          {isZh ? (
            <>
              一个 App，
              <br />
              怎么装下<span style={{ color: PRIMARY_SOFT }}>求职</span>和
              <span style={{ color: PRIMARY_SOFT }}>招聘</span>两个世界？
            </>
          ) : (
            <>
              How does one app
              <br />
              hold <span style={{ color: PRIMARY_SOFT }}>job-seeking</span> and{" "}
              <span style={{ color: PRIMARY_SOFT }}>hiring</span> at once?
            </>
          )}
        </p>
        <p
          className="mx-auto mt-7 max-w-2xl text-balance px-5 text-sm leading-relaxed sm:text-base"
          style={{ color: "rgba(255,255,255,0.7)" }}
        >
          {isZh
            ? "切换身份时，经纪人、委托和消息也随之切换，双方记录互不影响。"
            : "Each role has its own agents, requests and conversations."}
        </p>
      </div>
    </section>
  );
}

/* 真实 Tab 图标（frontend-app-demo: src/icons/HomeIcon.svg / ChatIcon.svg / UserIcon.svg，描边色换成主题绿） */
const HomeTabIcon = ({ color = PRIMARY }: { color?: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 15.5H11C9.89543 15.5 9 16.3954 9 17.5V20.5C9 21.0523 8.55228 21.5 8 21.5H6.5C4.29086 21.5 2.5 19.7091 2.5 17.5L2.5 10.9384C2.5 9.71422 3.06058 8.55744 4.02142 7.79888L4.875 7.125L9.03125 3.84375L9.625 3.375C11.0175 2.27565 12.9825 2.27565 14.375 3.375L19.9786 7.79888C20.9394 8.55744 21.5 9.71422 21.5 10.9384V17.5C21.5 19.7091 19.7091 21.5 17.5 21.5H16C15.4477 21.5 15 21.0523 15 20.5V18.5"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);
const ChatTabIcon = ({ color = PRIMARY }: { color?: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path
      d="M20.6622 7C21.513 8.47087 22 10.1786 22 12C22 17.5228 17.5228 22 12 22C10.2435 22 8.59274 21.5471 7.15817 20.7518C6.89316 20.6048 6.57856 20.5681 6.29285 20.6691L3.77026 21.5605C2.81913 21.8966 1.90292 20.9804 2.23902 20.0292L3.1673 17.4022C3.26437 17.1275 3.23426 16.8254 3.10104 16.5662C2.39724 15.1974 2 13.6451 2 12C2 6.47715 6.47715 2 12 2C14.2516 2 16.3295 2.74418 18.001 4"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="7.05005" cy="12.0508" r="1.25" fill={color} />
    <circle cx="12.05" cy="12.0508" r="1.25" fill={color} />
    <circle cx="17.05" cy="12.0508" r="1.25" fill={color} />
  </svg>
);
const UserTabIcon = ({ color = PRIMARY }: { color?: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path
      d="M8.47145 15.2478C8.35366 14.8206 8.62861 14.3834 9.06772 14.3238C12.2115 13.8971 15.4327 14.2239 18.458 15.3043C19.6824 15.7416 20.4998 16.9017 20.5 18.2018V19.7047C20.5 21.5182 18.8939 22.9113 17.0986 22.6549L16.0078 22.4996C13.1837 22.0962 10.3163 22.0962 7.49219 22.4996L6.40137 22.6549C4.60614 22.9113 3 21.5182 3 19.7047V18.2018C3.00018 16.9017 3.81765 15.7416 5.04199 15.3043C5.22001 15.2407 5.3987 15.1797 5.57801 15.1213C5.97392 14.9923 6.39095 15.228 6.50161 15.6295C6.61101 16.0263 6.37945 16.4357 5.98844 16.5645C5.84046 16.6133 5.69293 16.6639 5.5459 16.7164C4.91872 16.9406 4.50018 17.5357 4.5 18.2018V19.7047C4.5 20.6054 5.29785 21.2979 6.18945 21.1705L7.28027 21.0143C10.245 20.5908 13.255 20.5908 16.2197 21.0143L17.3105 21.1705C18.2022 21.2979 19 19.7047 19 19.7047V18.2018C18.9998 17.5357 18.5813 16.9406 17.9541 16.7164C15.1743 15.7236 12.2151 15.4189 9.32523 15.802C8.94216 15.8528 8.57416 15.6203 8.47145 15.2478Z"
      fill={color}
    />
    <circle cx="4.57143" cy="4.57143" r="4.57143" transform="matrix(-1 0 0 1 16 2)" stroke={color} strokeWidth="1.5" />
  </svg>
);

interface MNode {
  name: string;
  en: string;
  demo?: "home" | "review" | "chat" | "picker" | "privacy" | "interview";
  children?: MNode[];
}

// Show the main destinations under each tab, without individual controls or form fields.
const HOME_FLOWS: MNode[] = [
  {
    name: "我的委托", en: "Requests", demo: "home",
    children: [
      { name: "求职委托", en: "Job search" },
      { name: "招聘委托", en: "Hiring", children: [
        { name: "候选人复核", en: "Candidate review", demo: "review" },
      ] },
    ],
  },
  {
    name: "推荐岗位", en: "Recommended jobs",
    children: [{ name: "岗位详情", en: "Job details" }, { name: "投递进度", en: "Application status" }],
  },
  { name: "人才行情", en: "Talent market" },
];

const CHAT_FLOWS: MNode[] = [
  {
    name: "经纪人会话", en: "Agent conversations",
    children: [
      { name: "AI 对话", en: "AI chat", demo: "chat" },
      { name: "语音访谈", en: "Voice interview", demo: "interview" },
    ],
  },
  {
    name: "求职招聘沟通", en: "Direct messages",
    children: [{ name: "对方主页", en: "Contact profile" }, { name: "相关岗位", en: "Related job" }],
  },
];

const PROFILE_FLOWS: MNode[] = [
  { name: "我的经纪人", en: "My agent", demo: "picker" },
  { name: "求职期望", en: "Job preferences" },
  { name: "岗位管理", en: "Job management" },
  {
    name: "资料库", en: "Documents",
    children: [
      { name: "在线简历", en: "Résumé" },
      { name: "简历可见范围", en: "Résumé visibility", demo: "privacy" },
    ],
  },
  { name: "账号与隐私", en: "Account & privacy" },
];

const BranchContext = createContext<{
  isZh: boolean;
  selected: MNode | null;
  select: (node: MNode | null) => void;
}>({ isZh: true, selected: null, select: () => {} });

function MTreeNode({ node }: { node: MNode }) {
  const { isZh, selected, select } = useContext(BranchContext);
  const label = isZh ? node.name : node.en;
  return (
    <div className={styles.branch}>
      <div className={styles.row}>
        {node.demo ? (
          <a className={styles.node} href={`#agent-${node.demo}`}>{label}</a>
        ) : (
          <button type="button" className={styles.node}
            aria-pressed={selected === node}
            onClick={() => select(selected === node ? null : node)}>
            {label}
          </button>
        )}
      </div>
      {node.children && (
        <div className={styles.children}>
          {node.children.map((c) => (
            <MTreeNode key={c.name} node={c} />
          ))}
        </div>
      )}
    </div>
  );
}

const TABS = [
  {
    zh: "首页", en: "Home", icon: HomeTabIcon, flows: HOME_FLOWS,
    descZh: "发起求职或招聘委托，查看匹配结果。",
    descEn: "Start a job search or hiring request and review matches.",
  },
  {
    zh: "消息", en: "Messages", icon: ChatTabIcon, flows: CHAT_FLOWS,
    descZh: "和经纪人聊需求，与对方直接沟通。",
    descEn: "Tell your agent what you need and talk directly to a match.",
  },
  {
    zh: "我的", en: "Profile", icon: UserTabIcon, flows: PROFILE_FLOWS,
    descZh: "管理求职期望、岗位和简历可见范围。",
    descEn: "Manage job preferences, openings and résumé visibility.",
  },
];

function ArchitectureMap({ isZh }: { isZh: boolean }) {
  const [selected, select] = useState<MNode | null>(null);
  return (
    <BranchContext.Provider value={{ isZh, selected, select }}>
      <div className={styles.map} onKeyDown={event => {
        if (event.key === "Escape") select(null);
      }}>
        <div className={styles.diagram}>
          {TABS.map(({ zh, en, icon: Icon, descZh, descEn, flows }) => (
            <div key={en} className={styles.tree}>
              <h3><Icon />{isZh ? zh : en}</h3>
              <p>{isZh ? descZh : descEn}</p>
              <div className={styles.roots}>
                {flows.map(node => <MTreeNode key={node.name} node={node} />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </BranchContext.Provider>
  );
}

function BeatArchitecture({ isZh, editorial }: { isZh: boolean; editorial?: boolean }) {
  return (
    <section
      data-nav-theme="light"
      className="theme-light relative overflow-hidden"
      style={{ background: editorial ? undefined : "linear-gradient(180deg, #E9F8F1 0%, #FFFFFF 48%)", fontFamily: SYSTEM_FONT }}
    >
      {!editorial && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-40"
          style={{
            backgroundImage: "radial-gradient(rgba(111,205,174,0.4) 1.2px, transparent 1.2px)",
            backgroundSize: "14px 14px",
            maskImage: "linear-gradient(180deg, black, transparent)",
            WebkitMaskImage: "linear-gradient(180deg, black, transparent)",
          }}
        />
      )}
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-24">
        <h2
          id="product-map"
          className="ready-heading scroll-mt-24 display text-3xl leading-[1.15] sm:text-5xl"
        >
          {isZh ? "产品架构" : "Product architecture"}
        </h2>

        {editorial && (
          <p className="ready-premise">{isZh
            ? "在「首页」发起委托，在「消息」沟通，在「我的」管理资料和隐私。"
            : "Start a request in Home, chat in Messages, and manage your details and privacy in Profile."}</p>
        )}
        <ArchitectureMap isZh={isZh} />
      </div>
    </section>
  );
}

/* ================= 区块 ================= */

export function AgentAppArch({ locale, editorial }: { locale: Locale; editorial?: boolean }) {
  const isZh = locale === "zh";
  if (editorial) return <BeatArchitecture isZh={isZh} editorial />;
  return (
    <>
      <BeatBackground isZh={isZh} />
      <BeatStatus isZh={isZh} />
      <BeatIntro isZh={isZh} />
      <BeatArchitecture isZh={isZh} />
    </>
  );
}
