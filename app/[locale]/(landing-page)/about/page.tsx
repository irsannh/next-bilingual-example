import { getTranslations } from "next-intl/server";

export default async function Page() {
  const t = await getTranslations();

  return (
    <div className="h-screen w-full flex items-center justify-center">
      <h1 className="text-black font-bold text-3xl">{t("about.title")}</h1>
    </div>
  );
}
