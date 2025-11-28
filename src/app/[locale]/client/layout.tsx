import { Language } from "@/i18n/types";
import { IntlProvider } from "@/components/I18nProvider";
import { setRequestLocale } from "next-intl/server";
import { getMessages } from "@/i18n/translator";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

/**
 * Renders the provider as a client component that is provided the locale and messages from the server.
 */
export default async function ClientLayout({ children, params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Language);
  const messages = getMessages(locale as Language);

  return (
    <IntlProvider locale={locale as Language} messages={messages}>
      {children}
    </IntlProvider>
  );
}
