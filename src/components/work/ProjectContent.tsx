import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { Project } from "@/content/projects";
import { Reveal } from "@/components/Reveal";
import { NewsDanmaku } from "@/components/work/NewsDanmaku";
import { CyberGameRules } from "@/components/work/CyberGameRules";
import { CyberGameComponents } from "@/components/work/CyberGameComponents";
import { OperationalVisualGallery } from "@/components/work/OperationalVisualGallery";
import { GameCollectionShowcase } from "@/components/work/GameCollectionShowcase";
import { AgentWheelShowcase } from "@/components/work/AgentWheelShowcase";
import { AgentChatShowcase } from "@/components/work/AgentChatShowcase";
import { AgentScreensShowcase } from "@/components/work/AgentScreensShowcase";
import { AgentHomeShowcase } from "@/components/work/AgentHomeShowcase";
import { AgentDelegateShowcase } from "@/components/work/AgentDelegateShowcase";
import { AgentVoiceShowcase, InterviewPreview } from "@/components/work/AgentVoiceShowcase";
import { AgentPrivacyShowcase } from "@/components/work/AgentPrivacyShowcase";
import { AgentDesignSystem } from "@/components/work/AgentDesignSystem";
import { AgentAppArch, AgentMatchIntro } from "@/components/work/AgentAppArch";
import { AgentSelectionProvider } from "@/components/work/AgentSelectionContext";
import { MoodTraceShowcase } from "@/components/work/mood/MoodTraceShowcase";

export function ProjectContent({ project, locale, editorial = false }: { project: Project; locale: Locale; editorial?: boolean }) {
  const { slug } = project;
  const zh = locale === "zh";
  const dict = getDictionary(locale);
  const isPosterCollection = slug === "event-visual";
  return (
    <>
      {/* 我的职责（叙事板块，配了 roleDetail 才显示）——左标签右正文，
          与正文章节同一网格（md:grid-cols-[180px_1fr]） */}
      {!editorial && project.roleDetail?.[locale]?.length ? (
        <section data-nav-theme="light" className="bg-bg">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16">
            <Reveal>
              <div className="grid gap-4 md:grid-cols-[180px_1fr] md:gap-10">
                <h2 className="display text-xl text-accent sm:text-2xl">
                  {dict.project.role}
                </h2>
                <div className="max-w-3xl space-y-4">
                  {project.roleDetail[locale].map((para, i) => (
                    <p
                      key={i}
                      className="text-base leading-relaxed text-fg/85 sm:text-lg"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* 弹幕式项目背景（仅部分项目有） */}
      {project.introImages && project.introQuote ? (
        <div id="background" className="scroll-mt-20">
          <NewsDanmaku
            images={project.introImages}
            quote={project.introQuote[locale]}
            question={locale === "zh"
              ? "我们如何保护个人权益，避免隐私被窥探？"
              : "How can we protect our personal rights and stop living under surveillance?"}
            answer={locale === "zh"
              ? "让更多人意识到信息泄露的危害、建立防范意识——这就是这个项目的初衷。我们选择用游戏卡牌这种轻松的形式，让玩家在对抗中理解隐私安全的重要性。"
              : "Raising awareness of information leakage and building a sense of prevention — that's the purpose of this project. We chose a card game format so players can grasp the importance of privacy security through play."}
          />
        </div>
      ) : null}

      {project.video ? (
        <div id="video" className="scroll-mt-20">
          <GameVideoShowcase locale={locale} video={project.video} />
        </div>
      ) : null}

      {project.metrics?.length || project.socialProof ? (
        <div id="impact" className="scroll-mt-20">
          <ProjectImpactShowcase locale={locale} project={project} />
        </div>
      ) : null}

      {project.gameItems?.length ? (
        <div id="cases" className="scroll-mt-20">
          <GameCollectionShowcase editorial={editorial} locale={locale} items={project.gameItems} />
        </div>
      ) : null}

      {isPosterCollection && project.gallery?.length ? (
        <div id="gallery" className="scroll-mt-20">
          <OperationalVisualGallery
            editorial={editorial}
            locale={locale}
            title={locale === "zh" ? "浙里等你" : "Travel in Zhejiang"}
            description={
              locale === "zh"
                ? "浙江旅游推广海报和相关周边设计。"
                : "A poster and merchandise design project for Zhejiang tourism."
            }
            images={project.gallery}
          />
        </div>
      ) : null}

      {/* 游戏规则 */}
      {project.gameRules ? (
        <div id="rules" className="scroll-mt-20">
          <CyberGameRules locale={locale} rules={project.gameRules} />
        </div>
      ) : null}

      {slug === "cyber-warfare" ? (
        <div id="components" className="scroll-mt-20">
          <CyberGameComponents locale={locale} />
        </div>
      ) : null}

      {slug === "shipped-app" ? (
        <AgentSelectionProvider>
          {editorial && <AgentMatchIntro locale={locale} />}
          <div id="architecture" className="scroll-mt-20">
            <AgentAppArch editorial={editorial} locale={locale} />
          </div>
          {!editorial && (
            <div id="design-system" className="scroll-mt-20">
              <AgentDesignSystem locale={locale} />
            </div>
          )}
          <div id="features" className="scroll-mt-20">
            {editorial ? (
              <AgentChatShowcase locale={locale} editorial />
            ) : (
              <>
                <AgentWheelShowcase locale={locale} />
                <AgentHomeShowcase locale={locale} />
              </>
            )}
            {editorial ? (
              <>
                <section id="agent-interview" className="scroll-mt-20" data-nav-theme="light">
                  <div className="story-row story-copy">
                    <h2>{zh ? "语音访谈" : "Voice interview"}</h2>
                    <p>{zh
                      ? "光球随对话节奏变化。访谈结束后，三张便签记录求职者的优势、表达风格和求职方向。"
                      : "The orb responds as job seekers talk. Afterwards, the agent captures strengths, communication style and career goals in three notes."}</p>
                  </div>
                  <InterviewPreview locale={locale} />
                </section>
                <AgentDelegateShowcase locale={locale} editorial />
              </>
            ) : (
              <>
                <AgentDelegateShowcase locale={locale} />
                <AgentVoiceShowcase locale={locale} />
                <AgentChatShowcase locale={locale} />
                <AgentPrivacyShowcase locale={locale} />
              </>
            )}
          </div>
          <div id="screens" className="scroll-mt-20 overflow-hidden">
            <AgentScreensShowcase locale={locale} />
          </div>
        </AgentSelectionProvider>
      ) : null}

      {/* 心绪轨迹：展示框架（占位卡槽待素材替换） */}
      {slug === "mood-trace" ? <MoodTraceShowcase editorial={editorial} locale={locale} /> : null}

      {/* 正文章节 */}
      <div>
        {project.sections.map((s, i) => (
          <section
            key={s.heading[locale]}
            data-nav-theme="light"
            className={i % 2 === 0 ? "bg-bg-gray" : "bg-bg"}
          >
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-24">
              <Reveal>
                <div className="grid gap-4 md:grid-cols-[180px_1fr] md:gap-10">
                  <h2 className="display text-xl text-accent sm:text-2xl">
                    {s.heading[locale]}
                  </h2>
                  <div className="space-y-4">
                    {s.body[locale].map((para, j) => (
                      <p key={j} className="text-base leading-relaxed text-muted sm:text-lg">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        ))}
      </div>

    </>
  );
}

function ProjectImpactShowcase({
  locale,
  project,
}: {
  locale: Locale;
  project: Project;
}) {
  return (
    <section data-nav-theme="light" className="bg-bg-soft">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[360px_1fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <span className="font-sans text-xs uppercase tracking-wider text-muted">
              {locale === "zh" ? "上线表现" : "Launch impact"}
            </span>
            <h2 className="display mt-2 text-2xl sm:text-4xl">
              {locale === "zh" ? "数据与玩家反馈" : "Metrics and player feedback"}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {locale === "zh"
                ? "用上线后的真实数据和社媒讨论补充说明这个小游戏的传播表现。"
                : "Post-launch metrics and social discussion show how the mini game performed beyond the build itself."}
            </p>

            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5"
              >
                {locale === "zh" ? "体验游戏" : "Play the game"} ↗
              </a>
            ) : null}
          </div>

          <div className="space-y-8">
            {project.metrics?.length ? (
              <MetricGrid locale={locale} metrics={project.metrics} />
            ) : null}

            {project.socialProof ? (
              <SocialProofGallery
                locale={locale}
                socialProof={project.socialProof}
              />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricGrid({
  locale,
  metrics,
}: {
  locale: Locale;
  metrics: NonNullable<Project["metrics"]>;
}) {
  return (
    <div className="mt-8 grid gap-3 sm:grid-cols-3">
      {metrics.map((metric) => (
        <div
          key={`${metric.value[locale]}-${metric.label[locale]}`}
          className="border border-line bg-bg px-4 py-5"
        >
          <p className="display text-3xl text-accent sm:text-4xl">
            {metric.value[locale]}
          </p>
          <p className="mt-2 font-sans text-xs uppercase tracking-wider text-fg">
            {metric.label[locale]}
          </p>
          {metric.description ? (
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {metric.description[locale]}
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function SocialProofGallery({
  locale,
  socialProof,
}: {
  locale: Locale;
  socialProof: NonNullable<Project["socialProof"]>;
}) {
  return (
    <div className="mt-10">
      <span className="font-sans text-xs uppercase tracking-wider text-muted">
        {socialProof.eyebrow[locale]}
      </span>
      <h3 className="display mt-2 text-xl sm:text-3xl">
        {socialProof.heading[locale]}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
        {socialProof.body[locale]}
      </p>

      <div className="mt-6 columns-1 gap-4 sm:columns-2">
        {socialProof.images.map((image) => (
          <div
            key={image.src}
            className="mb-4 break-inside-avoid overflow-hidden border border-line bg-bg"
          >
            <Image
              src={image.src}
              alt={image.alt[locale]}
              width={image.width}
              height={image.height}
              sizes="(max-width: 639px) 100vw, 360px"
              className="h-auto w-full"
              unoptimized
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function GameVideoShowcase({
  locale,
  video,
}: {
  locale: Locale;
  video: NonNullable<Project["video"]>;
}) {
  return (
    <section data-nav-theme="light" className="bg-bg">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(280px,420px)] lg:items-center">
        <div className="max-w-xl">
          <span className="font-sans text-xs uppercase tracking-wider text-muted">
            {locale === "zh" ? "实机展示" : "Live Demo"}
          </span>
          <h2 className="display mt-2 text-2xl sm:text-4xl">
            {video.title[locale]}
          </h2>
          {video.caption ? (
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {video.caption[locale]}
            </p>
          ) : null}
        </div>

        <GameVideoPlayer locale={locale} video={video} />
      </div>
    </section>
  );
}

function GameVideoPlayer({
  locale,
  video,
}: {
  locale: Locale;
  video: NonNullable<Project["video"]>;
}) {
  return (
    <div className="mx-auto w-full max-w-[420px] overflow-hidden rounded-[28px] border border-line bg-black p-2 shadow-2xl">
      <video
        controls
        playsInline
        preload="metadata"
        poster={video.poster}
        aria-label={video.title[locale]}
        className="aspect-[603/1108] max-h-[78vh] w-full rounded-[20px] bg-black object-contain"
      >
        <source src={video.src} type="video/mp4" />
        {locale === "zh"
          ? "你的浏览器不支持视频播放。"
          : "Your browser does not support video playback."}
      </video>
    </div>
  );
}
