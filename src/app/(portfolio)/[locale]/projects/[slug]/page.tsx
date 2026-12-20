import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";
import { getProject, projects } from "@/content/projects";
import { ProjectContent } from "@/components/work/ProjectContent";
import { catalog } from "../catalog";
import { Viewer } from "./Viewer";
import "@/app/globals.css";
import "../projects.css";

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
  const labels = getDictionary(locale).project;
  const credits = (["role","team","tools","duration"] as const)
    .filter(key=>project[key][locale].trim());
  const items = catalog(locale);
  const index = items.findIndex(p=>p.slug===slug);
  const item = items[index];
  const next = items[(index+1)%items.length];
  return <main className="case-study">
    <header className="case-intro">
      <h1>{item.title}<i className="ink" data-group={item.group} aria-hidden>{item.group}</i></h1>
      <p>{project.year}</p>
      <Viewer item={item}/>
      <div>{project.summary[locale]}</div>
    </header>
    <article className="overflow-x-clip">
      <ProjectContent project={project} locale={locale}/>
    </article>
    <dl className="case-credits">
      {credits.map(key=><div key={key}><dt>{labels[key]}</dt><dd>{project[key][locale]}</dd></div>)}
      {project.link && <div><dt>{labels.visit}</dt><dd><a href={project.link}>{item.title} ↗</a></dd></div>}
    </dl>
    <a href={next.href} className="next-case">
      <small>next project ↓</small>
      <strong>{next.title}</strong>
      <img src={next.cover} alt="" loading="lazy"/>
    </a>
  </main>;
}
