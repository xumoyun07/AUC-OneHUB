"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Theme } from "@astryxdesign/core/theme";
import { LinkProvider } from "@astryxdesign/core/Link";
import { themes, defaultThemeSlug } from "../../astryx-themes";
import type { Locale } from "@/src/types/alfa";
import { getDictionary, type Dictionary } from "@/src/lib/i18n";
import { localePath, stripLocalePrefix } from "@/src/lib/utils";

interface SiteContextValue {
  locale: Locale;
  setLocale: (loc: Locale) => void;
  dict: Dictionary;
  href: (path: string) => string;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const router = useRouter();

  const urlLocale: Locale =
    pathname === "/ms" || pathname.startsWith("/ms/") ? "ms" : "en";
  const [locale, setLocaleState] = useState<Locale>(urlLocale);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    setLocaleState(urlLocale);
    document.documentElement.lang = urlLocale;
  }, [urlLocale]);

  const setLocale = (loc: Locale) => {
    setLocaleState(loc);
    document.documentElement.lang = loc;
    const base = stripLocalePrefix(pathname);
    router.push(localePath(base, loc));
  };

  const dict = getDictionary(locale);
  const href = (path: string) => localePath(path, locale);

  return (
    <Theme theme={themes[defaultThemeSlug]} mode="light">
      <LinkProvider component={Link}>
        <SiteContext.Provider
          value={{
            locale,
            setLocale,
            dict,
            href,
            searchOpen,
            setSearchOpen,
          }}
        >
          {children}
        </SiteContext.Provider>
      </LinkProvider>
    </Theme>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used within SiteProvider");
  }
  return ctx;
}
