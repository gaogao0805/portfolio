import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { catalog } from "./catalog";
import { Gallery } from "./Gallery";
import "./projects.css";

export const metadata = { title: "works · Zoey" };

export default async function Works({ params }: { params: Promise<{locale:string}> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <Gallery items={catalog(locale)} />;
}
