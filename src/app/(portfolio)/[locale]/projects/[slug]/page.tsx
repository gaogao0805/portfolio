import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import { getProject, projects } from "@/content/projects";
import { ProjectContent } from "@/components/work/ProjectContent";
import { CoverPair } from "../CoverPair";
import { catalog } from "../catalog";
import "@/app/globals.css";
import "../projects.css";
import "./story.css";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

type Props = {params:Promise<{locale:string;slug:string}>};

export async function generateMetadata({params}:Props) {
  const {locale,slug} = await params;
  const project = getProject(slug);
  if (project && isLocale(locale)) return {title:project.title[locale]+" · Zoey"};
}

export default async function CaseStudy({params}:Props) {
  const {locale,slug} = await params;
  const project = getProject(slug);
  if (!project || !isLocale(locale)) notFound();
  const { project: labels } = getDictionary(locale);
  const ready = slug === "shipped-app";
  const headline = ready
    ? (locale === "zh" ? "为求职者和招聘方设计的 AI 经纪人" : "AI agents for job seekers and recruiters")
    : project.headline[locale];
  const overview = ready
    ? [locale === "zh"
      ? "我主导了从调研到上线的体验设计。经纪人通过对话了解用户的偏好和能力，再根据行为和反馈调整推荐。"
      : "I led the design from research to launch. Agents learn about skills and preferences through conversation and refine their recommendations based on behavior and feedback."]
    : project.roleDetail?.[locale] ?? [project.summary[locale]];
  const credits = (["role","team","tools","duration"] as const)
    .filter(key=>project[key][locale].trim());
  const items = catalog(locale);
  const index = items.findIndex(p=>p.slug===slug);
  const item = items[index];
  const prev = items[(index+items.length-1)%items.length];
  const next = items[(index+1)%items.length];
  return <main className="case-study" data-project={slug}>
    <header className="case-intro" id="overview">
      <div className="case-title">
        <h1>{item.title}</h1>
        <p>{headline}</p>
      </div>
      <div className="case-details">
        <dl>
          <div>
            <dt>{locale === "zh" ? "项目类型" : "Type"}</dt>
            <dd>{project.category[locale]}</dd>
          </div>
          <div>
            <dt>{labels.year}</dt>
            <dd>{project.year}</dd>
          </div>
          {credits.map(key => (
            <div key={key}>
              <dt>{labels[key]}</dt>
              <dd>{project[key][locale]}</dd>
            </div>
          ))}
        </dl>
        <section className="case-overview">
          <h2>{locale === "zh" ? "项目概览" : "Overview"}</h2>
          {overview.map(text => <p key={text}>{text}</p>)}
          {project.link && <a href={project.link}>{labels.visit} ↗</a>}
        </section>
      </div>
    </header>
    <div className="case-media">
      {item.cover && item.detailCover
        ? <CoverPair left={item.cover} right={item.detailCover} title={item.title} />
        : <img src={item.cover} alt={item.title} />}
    </div>
    <article className="case-story overflow-x-clip">
      <ProjectContent project={project} locale={locale} editorial/>
    </article>
    <footer className="case-end">
      <nav aria-label={locale === "zh" ? "切换项目" : "Project navigation"}>
        <a href={prev.href} rel="prev"><small>← {labels.prev}</small>{prev.title}</a>
        <a href={next.href} rel="next"><small>{labels.next} →</small>{next.title}</a>
      </nav>
    </footer>
  </main>;
}
