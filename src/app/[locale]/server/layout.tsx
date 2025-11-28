import { Language } from "@/i18n/types";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

/**
 * Renders the provider on the server via a server component.
 */
export default async function ServerLayout({ children, params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Language);

  return <NextIntlClientProvider>{children}</NextIntlClientProvider>;
}
