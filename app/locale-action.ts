"use server";

import { cookies } from "next/headers";
import { hasLocale } from "next-intl";
import { localeCookie, locales } from "../i18n/config";

export async function setSiteLocale(locale: string) {
  if (!hasLocale(locales, locale)) return;

  (await cookies()).set(localeCookie, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    httpOnly: true,
    sameSite: "lax",
  });
}
