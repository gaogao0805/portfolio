import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, locales } from "@/i18n/config";
import "./preview.css";

export async function generateMetadata({ params }: { params: Promise<{locale:string}> }) {
  const {locale} = await params;
  if (!isLocale(locale)) return {};
  const {meta} = getDictionary(locale);
  return { ...meta, openGraph: { ...meta, type: "website" } };
}

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

export default async function PortfolioLayout({ children, params }: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const home = `/${locale}/`;
  return (
    <html lang={locale === "zh" ? "zh-CN" : "en"}>
      <body>
        <nav className="preview-nav" aria-label="Main">
          <a href={home + "projects/"}>works</a>
          <a href={home + "#top"} aria-label="Zoey">
            <img src="/logo.svg" alt="" width="630" height="341" />
          </a>
          <a href={home + "#contact"}>contact</a>
        </nav>
        {children}
      </body>
    </html>
  );
}
