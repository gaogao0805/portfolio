"use client";

import { usePathname } from "next/navigation";
import { otherLocale } from "@/i18n/config";

export function LanguageLink() {
  const pathname = usePathname();
  const target = otherLocale(/^\/(?:preview\/)?en(\/|$)/.test(pathname) ? "en" : "zh");
  const href = pathname.replace(/^\/(preview\/)?(zh|en)(?=\/|$)/, (_, prefix) =>
    "/" + (prefix ?? "") + target
  );
  return (
    <a
      className="language-link"
      href={href}
      hrefLang={target}
      lang={target}
      aria-label={target === "en" ? "Switch to English" : "切换到中文"}
      onClick={event => {
        event.currentTarget.href = href + location.search + location.hash;
      }}
    >
      {target === "en" ? "EN" : "中"}
    </a>
  );
}
