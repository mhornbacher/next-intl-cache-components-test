import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";
import { Languages } from "./types";

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: Languages,

  // Used when no locale matches
  defaultLocale: "en-US",
});

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
