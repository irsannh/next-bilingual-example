"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";

export default function Navbar() {
  const t = useTranslations("navbar");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const handleChangeLanguage = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = e.target.value;

    router.replace(pathname, {
      locale: nextLocale,
    });
  };

  return (
    <header className="w-full h-20 bg-blue-500 p-5">
      <div className="w-full h-full flex flex-row justify-between items-center">
        <h1 className="text-white text-4xl font-bold">Bilingual Apps</h1>
        <nav className="flex flex-row gap-x-4">
          <Link href="/" className="text-white text-lg font-medium">
            {t("home")}
          </Link>
          <Link href="/about" className="text-white text-lg font-medium">
            {t("about")}
          </Link>
          <Link href="/contact" className="text-white text-lg font-medium">
            {t("contact")}
          </Link>
        </nav>
        <select
          value={locale}
          onChange={handleChangeLanguage}
          className="text-white"
        >
          <option value="id" className="text-black">
            ID
          </option>
          <option value="en" className="text-black">
            EN
          </option>
        </select>
      </div>
    </header>
  );
}
