// import * as Sentry from "@sentry/nextjs";
import type { NextFetchEvent, NextRequest } from "next/server";
import type { MiddlewareFactory } from "./types";
import { getClientIp } from "./getClientIp";
import net from "net";

export const TIMEZONE_COOKIE = "tz";

export const withTimezone: MiddlewareFactory = (next) => {
  return async function withTimezone(
    request: NextRequest,
    event?: NextFetchEvent
  ) {
    let timezone = request.cookies.get(TIMEZONE_COOKIE)?.value ?? null;

    if (!timezone) {
      timezone = await getTimezone(request);
      if (timezone) request.cookies.set(TIMEZONE_COOKIE, timezone);
    }

    console.debug("timezone", { timezone });
    const response = await next(request, event);

    if (timezone && !request.cookies.get(TIMEZONE_COOKIE)) {
      console.debug("setting timezone cookie:", timezone);
      // 731 days - https://developer.chrome.com/blog/cookie-max-age-expires/
      response.cookies.set(TIMEZONE_COOKIE, timezone, {
        httpOnly: false,
        maxAge: 63_158_400, // 731 days
        path: "/",
      });
    }
    return response;
  };
};

async function getTimezone(request: NextRequest) {
  // if the client did not send a timezone. Try to get it from the IP address
  const ip = getClientIp(request.headers);

  if (!ip) {
    console.debug("no IP address found");
    return null;
  }

  console.debug("client IP address:", ip);

  if (isLocalIp(ip)) {
    console.debug("local ip address found");
    return null;
  }

  // Note, this API is rate limited to 45 requests per minute
  // If we are seeing higher traffic on this API we should pay for it
  // TODO: track our usage here to know if we are hitting this limit and alert on it
  try {
    console.debug("fetching timezone from ip-api");
    const response = await fetch(
      `http://ip-api.com/json/${ip}?fields=status,timezone`
    );
    console.debug("timezone fetched from ip-api");
    console.debug("response.status", response.status);

    if (!response.ok) {
      return null;
    }
    const { status, timezone } = (await response.json()) as {
      status: "success" | "fail";
      timezone: string;
    };

    console.debug("response", { status, timezone });

    return status === "success" ? timezone : null;
  } catch (e) {
    console.error(e);
    return null;
  }
}

// src https://stackoverflow.com/questions/13969655/how-do-you-check-whether-the-given-ip-is-internal-or-not
function isLocalIp(ip: string) {
  if (ip.substring(0, 7) === "::ffff:") ip = ip.substring(7);

  if (net.isIPv4(ip)) {
    // check localhost
    if (ip === "127.0.0.1") return true;

    return (
      /^(10)\.(.*)\.(.*)\.(.*)$/.test(ip) || // 10.0.0.0 - 10.255.255.255
      /^(172)\.(1[6-9]|2[0-9]|3[0-1])\.(.*)\.(.*)$/.test(ip) || // 172.16.0.0 - 172.31.255.255
      /^(192)\.(168)\.(.*)\.(.*)$/.test(ip) // 192.168.0.0 - 192.168.255.255
    );
  }

  // else: ip is IPv6
  const firstWord = ip.split(":").find((el) => !!el) ?? ""; //get first not empty word

  // equivalent of 127.0.0.1 in IPv6
  if (ip === "::1") return true;
  // The original IPv6 Site Local addresses (fec0::/10) are deprecated. Range: fec0 - feff
  else if (/^fe[c-f][0-f]$/.test(firstWord)) return true;
  // These days Unique Local Addresses (ULA) are used in place of Site Local.
  // Range: fc00 - fcff
  else if (/^fc[0-f]{2}$/.test(firstWord)) return true;
  // Range: fd00 - fcff
  else if (/^fd[0-f]{2}$/.test(firstWord)) return true;
  // Link local addresses (prefixed with fe80) are not routable
  else if (firstWord === "fe80") return true;
  // Discard Prefix
  else if (firstWord === "100") return true;

  // Any other IP address is not Unique Local Address (ULA)
  return false;
}
