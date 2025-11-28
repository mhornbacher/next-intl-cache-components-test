import { chain } from "@/middleware/chain";
import { withTimezone } from "@/middleware/withTimezone";
import { withLocale } from "@/middleware/withLocale";

// middleware runs first to last
export const proxy = chain([withTimezone, withLocale]);

export const config = {
  matcher: [
    // Skip Next.js internals, API routes, and all static files, unless found in search params
    "/((?!_next|relay-3ZUz|monitoring|.well-known|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
  ],
};
