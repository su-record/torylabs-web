import { notFound } from "next/navigation";
import PicStyle, { picStyleMetadata } from "@/views/PicStyle";
import { isLang, prefixed } from "@/content/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => prefixed;

export async function generateMetadata({ params }: PageProps<"/[lang]/pic-style">) {
  const { lang } = await params;
  return isLang(lang) ? picStyleMetadata(lang) : {};
}

export default async function Page({ params }: PageProps<"/[lang]/pic-style">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <PicStyle lang={lang} />;
}
