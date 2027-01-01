import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">{t("brand.name")}</h1>
      <p>{t("brand.tagline")}</p>
    </main>
  );
}