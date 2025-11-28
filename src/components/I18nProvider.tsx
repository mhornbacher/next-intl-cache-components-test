"use client";

import { NextIntlClientProvider } from "next-intl";
import type { Language, Messages } from "@/i18n/types";
import { useTimeZone } from "@/hooks/useTimezone";

export function IntlProvider({
  children,
  locale,
  messages,
}: {
  children: React.ReactNode;
  locale: Language;
  messages: Messages;
}) {
  const timeZone = useTimeZone();

  return (
    <NextIntlClientProvider
      locale={locale}
      timeZone={timeZone}
      messages={messages}
    >
      {children}
    </NextIntlClientProvider>
  );
}
