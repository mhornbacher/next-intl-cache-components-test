import { Suspense, use } from "react";
import { setRequestLocale } from "next-intl/server";
import { Language } from "@/i18n/types";
import { IntlProvider } from "@/components/I18nProvider";
import { DateComponent } from "@/components/DateComponent";
import { StreamedDateComponent } from "@/components/StreamedDateComponent";
import { getMessages } from "@/i18n/translator";
import { useTranslations } from "next-intl";

export default function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale as Language);

  const messages = getMessages(locale as Language);
  const t = useTranslations("web.dateComponent");
  const now = new Date("2024-01-01T00:00:00.000-0500");

  return (
    <main className="flex font-sans min-h-screen flex-col items-center justify-between p-24">
      <h1>{t("title", { orderDate: now })}</h1>
      <IntlProvider locale={locale as Language} messages={messages}>
        <Suspense fallback={<div>{"Loading..."}</div>}>
          <StreamedDateComponent />
        </Suspense>
      </IntlProvider>
    </main>
  );
}
