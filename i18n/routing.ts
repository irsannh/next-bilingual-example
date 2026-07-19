import { defineRouting } from "next-intl/routing";

// file ini digunakan untuk mendefinisikan bahasa yang didukung dalam web, yaitu ID dan EN.
export const routing = defineRouting({
  locales: ["id", "en"],
  defaultLocale: "id",
  localePrefix: "as-needed",
});
