import { defaultLocale } from "@/i18n/config";

export default function EntryPage() {
  const home = `./${defaultLocale}/`;
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${home}`} />
      <a href={home}>Zoey</a>
    </>
  );
}
