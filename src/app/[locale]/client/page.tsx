import { Suspense, use } from "react";
import { setRequestLocale } from "next-intl/server";
import { Language } from "@/i18n/types";
import { DateComponent } from "@/components/DateComponent";
import { StreamedDateComponent } from "@/components/StreamedDateComponent";

export default function ClientPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = use(params);
  setRequestLocale(locale as Language);

  return (
    <main className="flex font-sans min-h-screen flex-row items-center justify-between p-24">
      <section className="flex flex-col items-center justify-center text-center w-1/2">
        <DateComponent />
      </section>
      <section className="flex flex-col items-center justify-center text-center w-1/2">
        <Suspense fallback={<p>Loading streamed date component...</p>}>
          <StreamedDateComponent />
        </Suspense>
      </section>
    </main>
  );
}
