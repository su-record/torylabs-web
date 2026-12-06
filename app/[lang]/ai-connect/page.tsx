import { notFound } from "next/navigation";
import AiConnect, { aiConnectMetadata } from "@/views/AiConnect";
import { isLang, prefixed } from "@/content/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => prefixed;

export async function generateMetadata({ params }: PageProps<"/[lang]/ai-connect">) {
  const { lang } = await params;
  return isLang(lang) ? aiConnectMetadata(lang) : {};
}

export default async function Page({ params }: PageProps<"/[lang]/ai-connect">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <AiConnect lang={lang} />;
}
