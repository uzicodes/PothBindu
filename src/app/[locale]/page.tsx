import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { prisma } from "@/lib/prisma";

export default async function HomePage() {
  const t = await getTranslations();
  const locale = await getLocale();

  const divisions = await prisma.division.findMany({
    orderBy: { nameEn: "asc" },
    include: {
      districts: {
        orderBy: { nameEn: "asc" },
        include: {
          _count: { select: { spots: true } },
        },
      },
    },
  });

  return (
    <main className="p-6 max-w-4xl mx-auto space-y-6">
      <header className="flex items-center justify-between border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold">{t("brand.name")}</h1>
          <p className="text-sm opacity-70">{t("brand.tagline")}</p>
        </div>
        <Link
          href={`/${locale === "bn" ? "en" : "bn"}`}
          className="border px-3 py-1 text-sm"
        >
          {locale === "bn" ? "EN" : "বাংলা"}
        </Link>
      </header>

      <section className="space-y-6">
        {divisions.map((division) => (
          <div key={division.id}>
            <h2 className="text-lg font-semibold mb-2">
              {locale === "bn" ? division.nameBn : division.nameEn} (
              {division.districts.length})
            </h2>
            <ul className="flex flex-wrap gap-2">
              {division.districts.map((district) => (
                <li key={district.id}>
                  <Link
                    href={`/${locale}/districts/${district.slug}`}
                    className="inline-block border px-3 py-1 text-sm hover:bg-gray-100"
                  >
                    {locale === "bn" ? district.nameBn : district.nameEn} (
                    {district._count.spots})
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </main>
  );
}