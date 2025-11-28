import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { setRequestLocale } from "next-intl/server";
import { Languages, Language } from "../../i18n/types";
import { dir } from "../../i18n/utils";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return Languages.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: "Next Intl Cache Components",
  description:
    "Demonstration of Timezone issues with Next Intl and Cache Components",
};

/**
 * Renders the core HTML components and sets the locale for the request.
 */
export default async function RootLayout({ children, params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale as Language);

  return (
    <html lang={locale} dir={dir(locale)}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
