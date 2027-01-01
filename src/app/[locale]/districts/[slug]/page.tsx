import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";
import { prisma } from "@/lib/prisma";

export default async function DistrictPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const locale = await getLocale();

  const district = await prisma.district.findUnique({
    where: { slug },
    include: {
      division: true,
      spots: { orderBy: { nameEn: "asc" } },
    },
  });

  if (!district) {
    notFound();
  }

  const name = locale === "bn" ? district.nameBn : district.nameEn;
  const divisionName =
    locale === "bn" ? district.division.nameBn : district.division.nameEn;

  return (
    <main className="p-6 max-w-4xl mx-auto space-y-6">
      <Link href={`/${locale}`} className="text-sm underline">
        ← {locale === "bn" ? "সব জেলা" : "All districts"}
      </Link>

      <header className="border-b pb-4">
        <p className="text-sm opacity-70">{divisionName}</p>
        <h1 className="text-2xl font-bold">{name}</h1>
        <p className="text-xs opacity-60 mt-1">
          {district.lat.toFixed(4)}, {district.lng.toFixed(4)} · Advisory:{" "}
          {district.advisory}
        </p>
      </header>

      {district.spots.length === 0 ? (
        <p className="text-sm opacity-70">
          {locale === "bn"
            ? "এই জেলায় এখনো কোনো স্পট যোগ করা হয়নি।"
            : "No spots added to this district yet."}
        </p>
      ) : (
        <ul className="space-y-3">
          {district.spots.map((spot) => (
            <li key={spot.id} className="border p-4">
              <Link
                href={`/${locale}/spots/${spot.slug}`}
                className="font-semibold underline"
              >
                {locale === "bn" ? spot.nameBn : spot.nameEn}
              </Link>
              <p className="text-sm mt-1">
                {locale === "bn" ? spot.summaryBn : spot.summaryEn}
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}