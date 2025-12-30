import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['en', 'pl'],

  // Used when no locale matches
  defaultLocale: 'pl',
  localePrefix: "as-needed",
  pathnames: {
    '/': '/',
    '/configuration/[slug]': {
      'pl': '/konfiguracja/[slug]',
      'en': '/configuration/[slug]',
    },
    '/finalization/[slug]': {
      'pl': '/finalizacja/[slug]',
      'en': '/finalization/[slug]',
    },
  }
});