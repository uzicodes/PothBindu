import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { prisma } from "@/lib/prisma";

export default async function HomePage() {
  const locale = await getLocale();
  const t = await getTranslations();
  const divisions = await prisma.division.findMany({
    orderBy: { nameEn: "asc" },
    include: {
      districts: {
        orderBy: { nameEn: "asc" },
        include: {
          _count: {
            select: { spots: true },
          },
        },
      },
    },
  });

  const alternateLocale = locale === "bn" ? "en" : "bn";

  return (
    <>
      <header>
        <Link href={`/${locale}`}>{t("brand.name")}</Link>
        <span> — {t("brand.tagline")}</span>
        <Link href={`/${alternateLocale}`}>
          {locale === "bn" ? "English" : "বাংলা"}
        </Link>
      </header>

      <main>
        <section id="explore">
          <h1>{t("nav.explore")}</h1>
          <form role="search">
            <input
              type="search"
              name="q"
              placeholder={t("hero.placeholder")}
            />
            <button type="submit">{t("hero.search")}</button>
          </form>
        </section>

        <section id="districts">
          <h2>{t("nav.districts")}</h2>
          {divisions.map((division) => (
            <section key={division.id}>
              <h3>
                {locale === "bn" ? division.nameBn : division.nameEn}
              </h3>
              <ul>
                {division.districts.map((district) => (
                  <li key={district.id}>
                    <Link href={`/${locale}/districts/${district.slug}`}>
                      {locale === "bn" ? district.nameBn : district.nameEn}
                    </Link>{" "}
                    ({district._count.spots})
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </section>
      </main>
    </>
  );
}
