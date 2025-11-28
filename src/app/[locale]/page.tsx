import Link from "next/link";
import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import type { Language } from "@/i18n/types";

export default function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale as Language);

  const t = useTranslations();

  return (
    <main className="flex font-sans min-h-screen flex-col items-center justify-center gap-8 p-24">
      <h1>Cache Component Timezone Examples:</h1>
      <ul className="list-disc">
        <li>
          <Link href={`/${locale}/server`} className="underline cursor-pointer">
            Server Rendered Provider with Server Timezone
          </Link>
        </li>
        <li>
          <Link href={`/${locale}/client`} className="underline cursor-pointer">
            Client Rendered Provider with Local Timezone
          </Link>
        </li>
        <li>
          <Link href={`/${locale}/out`} className="underline cursor-pointer">
            No Provider
          </Link>
        </li>
      </ul>
      <p>Example Render (current language): {t(`common.locale.${locale}`)}</p>
    </main>
  );
}
