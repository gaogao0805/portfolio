import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { projects, getProject, getAdjacent } from "@/content/projects";
import { ProjectContent } from "@/components/work/ProjectContent";
import { ProjectToc } from "@/components/work/ProjectToc";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// 静态导出：只生成上面列出的项目页，未知 slug 返回 404
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project) return {};
  return {
    title: `${project.title[locale]} · Zoey`,
    description: project.summary[locale],
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const project = getProject(slug);
  if (!project) notFound();
  const dict = getDictionary(locale);
  const { prev, next } = getAdjacent(slug);

  const meta = [
    { label: dict.project.role, value: project.role[locale] },
    { label: dict.project.team, value: project.team[locale] },
    { label: dict.project.tools, value: project.tools[locale] },
    { label: dict.project.duration, value: project.duration[locale] },
    { label: dict.project.metric, value: project.metricBadge?.[locale] ?? "" },
    // 年份单独放在头部卡片右上角，不进 meta 列
  ].filter((m) => m.value.trim().length > 0);
  // 中文标题用得意黑（仅中文部分），纯拉丁标题（如 CYBER WARFARE）保持原字重与英文版一致
  const titleHasCjk = /[\u4e00-\u9fff]/.test(project.title.zh);

  return (
    <article data-nav-theme="light" className="overflow-x-clip">
      {/* 悬浮章节导航（仅配了 toc 的项目显示，返回键并入胶囊） */}
      {project.toc?.length ? (
        <ProjectToc
          locale={locale}
          items={project.toc}
          backHref={`/${locale}#work`}
          backLabel={dict.project.backToWork}
        />
      ) : (
        /* 无 TOC 的项目页：独立的深色圆角返回钮（移动端让位 Dock） */
        <Link
          href={`/${locale}#work`}
          aria-label={dict.project.backToWork}
          className="fixed left-5 top-24 z-40 hidden h-11 w-11 items-center justify-center rounded-2xl bg-[#161515] text-white shadow-[0_10px_26px_rgba(0,0,0,0.22)] transition-transform hover:-translate-x-0.5 sm:flex"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </Link>
      )}

      {/* 头部：浅灰大圆角卡片（标题 + meta + 年份右上 + 压纹封面） */}
      <header data-nav-theme="light" id="overview" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-6 sm:px-8 sm:pb-12 sm:pt-10">
          <div className="relative overflow-hidden rounded-[2rem] bg-bg-gray p-6 sm:p-12">
            {/* 压纹封面：低透明水印压入卡片右缘（自有质感，不抄照片拼贴） */}
            {project.cover ? (
              <div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 sm:block"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, black 55%)",
                  maskImage:
                    "linear-gradient(to right, transparent 0%, black 55%)",
                }}
              >
                <div
                  className="h-full w-full"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to top, black 55%, transparent 98%)",
                    maskImage:
                      "linear-gradient(to top, black 55%, transparent 98%)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.detailCover ?? project.cover}
                    alt=""
                    className="h-full w-full object-cover object-center opacity-[0.17] blur-[1px] grayscale-[35%]"
                  />
                </div>
              </div>
            ) : null}
            <div className="relative z-10">
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
                <div className="flex items-center gap-4 sm:gap-5">
                  {project.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.logo}
                      alt={`${project.title[locale]} App icon`}
                      className="h-14 w-14 shrink-0 rounded-[24%] border border-black/10 sm:h-16 sm:w-16"
                    />
                  ) : null}
                  <div>
                    <h1 className={`display max-w-3xl text-4xl leading-[1.15] sm:text-6xl ${locale === "zh" && titleHasCjk ? "font-smiley-cjk" : ""}`}>
                      {project.title[locale]}
                    </h1>
                  </div>
                </div>
                {/* 年份 + 体验 CTA 收进右上角 */}
                <div className="flex shrink-0 flex-col items-end gap-3">
                  <span className="font-sans text-xs uppercase tracking-wider text-muted sm:text-sm">
                    {project.year}
                  </span>
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block rounded-full bg-accent px-4 py-2 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5 sm:px-5 sm:py-2.5 sm:text-sm"
                    >
                      {dict.project.visit} ↗
                    </a>
                  ) : null}
                </div>
              </div>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:mt-6 sm:text-lg">
                {project.summary[locale]}
              </p>
              {meta.length ? (
                <dl
                  className={`mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-black/10 pt-7 ${
                    meta.length <= 3 ? "sm:grid-cols-3" : "sm:grid-cols-4"
                  }`}
                >
                  {meta.map((m) => (
                    <div key={m.label}>
                      <dt className="font-sans text-xs uppercase tracking-wider text-muted">
                        {m.label}
                      </dt>
                      <dd className="mt-1.5 text-sm text-fg">{m.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          </div>
        </div>
      </header>

      <ProjectContent project={project} locale={locale} />

      {/* 项目 meta 已并入头部卡片，不再单独成章 */}

      {/* 上一个 / 下一个 */}
      <nav data-nav-theme="light" className="border-t border-line">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-12 sm:grid-cols-2 sm:px-8">
          <Link href={`/${locale}/work/${prev.slug}`} className="group">
            <span className="font-sans text-xs uppercase tracking-wider text-muted">
              ← {dict.project.prev}
            </span>
            <p className="display mt-2 text-lg transition-colors group-hover:text-accent sm:text-xl">
              {prev.title[locale]}
            </p>
          </Link>
          <Link
            href={`/${locale}/work/${next.slug}`}
            className="group text-right"
          >
            <span className="font-sans text-xs uppercase tracking-wider text-muted">
              {dict.project.next} →
            </span>
            <p className="display mt-2 text-lg transition-colors group-hover:text-accent sm:text-xl">
              {next.title[locale]}
            </p>
          </Link>
        </div>
      </nav>
    </article>
  );
}
