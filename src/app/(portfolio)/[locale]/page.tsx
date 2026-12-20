import { notFound } from "next/navigation";
import { catalog } from "./projects/catalog";
import { site } from "@/content/site";
import { isLocale, otherLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Reel } from "./Reel";


const sketches = [
  "M48 12C4 7 0 83 43 87C93 95 101 10 48 12ZM29 31l-2 14m34-15-3 14M21 56Q44 95 71 53M12 29Q40-6 76 24",
  "M47 3L38 37 5 18 30 50 1 65 40 60 34 96 54 61 85 90 65 54 98 42 59 41 75 4 50 34Z",
  "M10 9L83 56 55 61 70 86 57 94 43 66 25 87Z M15 15L30 80M69 18L86 5M79 28L98 27M58 14L59 2",
  "M49 88C36 62 1 48 9 24Q22-6 49 30Q86-10 92 29C93 48 58 68 49 88ZM14 33Q21 52 47 78M53 30Q77 1 87 23",
  "M8 27L84 18 92 72 13 83Z M9 33L46 55 85 24M14 79L38 52M55 51L90 70M8 22L80 16",
  "M20 69C-6 94 7 102 31 77L86 22 73 9 20 69ZM21 68L30 77M63 22L75 34M9 91L18 86M19 43L3 40M35 28L28 12M52 73L67 91",
];

export default async function HomePage({ params }: { params: Promise<{locale:string}> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const zh = locale === "zh";
  const { home, nav } = getDictionary(locale);
  const items = catalog(locale);
  return (
    <main id="top" className="preview-home">
      <Reel items={items} intro={home.intro} zh={zh} />
      <section className="bio">
        <h2 lang="en">
          a little{" "}
          <span className="portrait">
            <img src={site.avatar} alt="" loading="lazy" />
            <svg aria-hidden viewBox="0 0 100 55">
              <path d="M16 48 5 11 37 32 50 4 63 32 94 8 84 45 Q50 38 16 48Z" />
            </svg>
          </span>{" "}more<br />
          about <span className="circled">me
            <svg aria-hidden viewBox="0 0 260 118">
              <path pathLength="1" d="M209 13 C139 -3 7 32 6 79 C5 126 197 111 245 57 C287 9 135 -9 46 38" />
            </svg>
          </span>
        </h2>
        <a className="resume-link" href={`/${locale}/about/#resume`}>
          {zh ? "查看简历" : "View resume"}
          <svg aria-hidden viewBox="0 0 24 24"><path d="M4 20 20 4M5 4h15v15" /></svg>
        </a>
      </section>
      <footer id="contact">
        {sketches.map((d,i) => <svg key={i} aria-hidden className="sketch" viewBox="0 0 100 100"><path d={d}/></svg>)}
        <h2>let’s work<br/>together<i>hey!</i></h2>
        <small>e-mail</small><a href={`mailto:${site.email}`}>{site.email}</a>
        {site.showPhone && <><small>phone</small><a href={`tel:${site.phone.replaceAll(" ","")}`}>{site.phone}</a></>}
        <div><a href={`/${otherLocale(locale)}/`}>{nav.langLabel}</a> · <a href="#top">↑</a></div>
      </footer>
    </main>
  );
}
