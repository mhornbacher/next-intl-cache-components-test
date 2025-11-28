import type { MiddlewareFactory } from "./types";
import { Languages } from "../i18n/types";
import Negotiator from "negotiator";
import { match } from "@formatjs/intl-localematcher";
import { NextResponse } from "next/server";

export const withLocale: MiddlewareFactory = (next) => {
  return async function withLocale(request, event) {
    let pathname = request.nextUrl.pathname;

    // go in order and attempt to validate that we have a locale
    if (Languages.some((locale) => pathname.startsWith(`/${locale}`))) {
      // Continue up the middleware chain
      return next(request, event);
    }

    // get all values from the accept-language header
    const languages = new Negotiator({
      headers: {
        "accept-language": request.headers.get("accept-language") ?? "",
      },
    }).languages();
    const locale = match(languages, Languages, "en-US");

    // TODO: allow for /en to map to en-US, etc.

    pathname = `/${locale}${pathname}`;
    return NextResponse.rewrite(new URL(pathname, request.url));
  };
};
