import { getTranslations } from "next-intl/server";

export default async function Footer() {
  const t = await getTranslations();
  return (
    <footer className="w-full h-32 p-5 bg-blue-500">
      <div className="w-full h-full flex flex-col justify-center items-center gap-y-4">
        <h1 className="text-white text-4xl font-bold">Bilingual Apps</h1>
        <p className="text-white font-medium text-base">
          {t("footer.description")}
        </p>
      </div>
    </footer>
  );
}
