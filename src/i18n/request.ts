import { getRequestConfig } from "next-intl/server";
import { getMessages } from "./translator";
import { AbstractIntlMessages } from "next-intl";
import { Languages, Language } from "./types";
import { cookies } from "next/headers";
import { TIMEZONE_COOKIE } from "@/middleware/withTimezone";
import { serverTimezone } from "@/constants";

export default getRequestConfig(async function getRequestConfig({
  requestLocale,
}) {
  const lang = await requestLocale;
  const timeZone = serverTimezone();
  // uncomment this to see the timezone detection in action
  //
  // const timeZone = await getTimeZone();
  const locale = Languages.includes(lang as Language)
    ? (lang as Language)
    : "en-US";

  const messages = getMessages(locale) as AbstractIntlMessages;

  console.debug("i18n config", { locale, timeZone });

  return {
    locale: locale,
    messages: messages,
    // default timezone is UTC, but we can override it with a cookie or having a signed in user
    timeZone: timeZone,
  };
});

// get the timezone from the user's session or from a cookie
// for the first time users/blank requests this is always America/New_York (our largest district)
async function getTimeZone(): Promise<string> {
  const cookie = await cookies();

  return cookie.get(TIMEZONE_COOKIE)?.value ?? serverTimezone();
}
