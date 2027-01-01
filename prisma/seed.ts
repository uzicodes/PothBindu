import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

const divisionsData = [
  {
    slug: "dhaka",
    nameBn: "ঢাকা",
    nameEn: "Dhaka",
    districts: [
      { slug: "dhaka", nameBn: "ঢাকা", nameEn: "Dhaka", lat: 23.8103, lng: 90.4125 },
      { slug: "faridpur", nameBn: "ফরিদপুর", nameEn: "Faridpur", lat: 23.607, lng: 89.8429 },
      { slug: "gazipur", nameBn: "গাজীপুর", nameEn: "Gazipur", lat: 24.0023, lng: 90.4264 },
      { slug: "gopalganj", nameBn: "গোপালগঞ্জ", nameEn: "Gopalganj", lat: 23.0051, lng: 89.8266 },
      { slug: "kishoreganj", nameBn: "কিশোরগঞ্জ", nameEn: "Kishoreganj", lat: 24.4449, lng: 90.7766 },
      { slug: "madaripur", nameBn: "মাদারীপুর", nameEn: "Madaripur", lat: 23.1641, lng: 90.1897 },
      { slug: "manikganj", nameBn: "মানিকগঞ্জ", nameEn: "Manikganj", lat: 23.8617, lng: 90.0003 },
      { slug: "munshiganj", nameBn: "মুন্সীগঞ্জ", nameEn: "Munshiganj", lat: 23.5422, lng: 90.5305 },
      { slug: "narayanganj", nameBn: "নারায়ণগঞ্জ", nameEn: "Narayanganj", lat: 23.6238, lng: 90.5 },
      { slug: "narsingdi", nameBn: "নরসিংদী", nameEn: "Narsingdi", lat: 23.922, lng: 90.7177 },
      { slug: "rajbari", nameBn: "রাজবাড়ী", nameEn: "Rajbari", lat: 23.7574, lng: 89.6445 },
      { slug: "shariatpur", nameBn: "শরীয়তপুর", nameEn: "Shariatpur", lat: 23.2423, lng: 90.4348 },
      { slug: "tangail", nameBn: "টাঙ্গাইল", nameEn: "Tangail", lat: 24.2513, lng: 89.9167 },
    ],
  },
  {
    slug: "chattogram",
    nameBn: "চট্টগ্রাম",
    nameEn: "Chattogram",
    districts: [
      { slug: "bandarban", nameBn: "বান্দরবান", nameEn: "Bandarban", lat: 22.1953, lng: 92.2184 },
      { slug: "brahmanbaria", nameBn: "ব্রাহ্মণবাড়িয়া", nameEn: "Brahmanbaria", lat: 23.9608, lng: 91.1115 },
      { slug: "chandpur", nameBn: "চাঁদপুর", nameEn: "Chandpur", lat: 23.2333, lng: 90.6713 },
      { slug: "chattogram", nameBn: "চট্টগ্রাম", nameEn: "Chattogram", lat: 22.3569, lng: 91.7832 },
      { slug: "coxs-bazar", nameBn: "কক্সবাজার", nameEn: "Cox's Bazar", lat: 21.4272, lng: 92.0058 },
      { slug: "cumilla", nameBn: "কুমিল্লা", nameEn: "Cumilla", lat: 23.4607, lng: 91.1809 },
      { slug: "feni", nameBn: "ফেনী", nameEn: "Feni", lat: 23.0159, lng: 91.3976 },
      { slug: "khagrachhari", nameBn: "খাগড়াছড়ি", nameEn: "Khagrachhari", lat: 23.1193, lng: 91.9847 },
      { slug: "lakshmipur", nameBn: "লক্ষ্মীপুর", nameEn: "Lakshmipur", lat: 22.9447, lng: 90.8282 },
      { slug: "noakhali", nameBn: "নোয়াখালী", nameEn: "Noakhali", lat: 22.8696, lng: 91.0994 },
      { slug: "rangamati", nameBn: "রাঙ্গামাটি", nameEn: "Rangamati", lat: 22.6533, lng: 92.1789 },
    ],
  },
  {
    slug: "khulna",
    nameBn: "খুলনা",
    nameEn: "Khulna",
    districts: [
      { slug: "bagerhat", nameBn: "বাগেরহাট", nameEn: "Bagerhat", lat: 22.6516, lng: 89.7859 },
      { slug: "chuadanga", nameBn: "চুয়াডাঙ্গা", nameEn: "Chuadanga", lat: 23.6402, lng: 88.8418 },
      { slug: "jashore", nameBn: "যশোর", nameEn: "Jashore", lat: 23.1664, lng: 89.2081 },
      { slug: "jhenaidah", nameBn: "ঝিনাইদহ", nameEn: "Jhenaidah", lat: 23.5448, lng: 89.1539 },
      { slug: "khulna", nameBn: "খুলনা", nameEn: "Khulna", lat: 22.8456, lng: 89.5403 },
      { slug: "kushtia", nameBn: "কুষ্টিয়া", nameEn: "Kushtia", lat: 23.9013, lng: 89.1205 },
      { slug: "magura", nameBn: "মাগুরা", nameEn: "Magura", lat: 23.4873, lng: 89.4199 },
      { slug: "meherpur", nameBn: "মেহেরপুর", nameEn: "Meherpur", lat: 23.7622, lng: 88.6318 },
      { slug: "narail", nameBn: "নড়াইল", nameEn: "Narail", lat: 23.1725, lng: 89.5127 },
      { slug: "satkhira", nameBn: "সাতক্ষীরা", nameEn: "Satkhira", lat: 22.7185, lng: 89.0705 },
    ],
  },
  {
    slug: "rajshahi",
    nameBn: "রাজশাহী",
    nameEn: "Rajshahi",
    districts: [
      { slug: "bogura", nameBn: "বগুড়া", nameEn: "Bogura", lat: 24.8465, lng: 89.3773 },
      { slug: "chapainawabganj", nameBn: "চাঁপাইনবাবগঞ্জ", nameEn: "Chapainawabganj", lat: 24.5965, lng: 88.2775 },
      { slug: "joypurhat", nameBn: "জয়পুরহাট", nameEn: "Joypurhat", lat: 25.0968, lng: 89.0227 },
      { slug: "naogaon", nameBn: "নওগাঁ", nameEn: "Naogaon", lat: 24.7936, lng: 88.9318 },
      { slug: "natore", nameBn: "নাটোর", nameEn: "Natore", lat: 24.4206, lng: 89.0006 },
      { slug: "pabna", nameBn: "পাবনা", nameEn: "Pabna", lat: 24.0064, lng: 89.2372 },
      { slug: "rajshahi", nameBn: "রাজশাহী", nameEn: "Rajshahi", lat: 24.3745, lng: 88.6042 },
      { slug: "sirajganj", nameBn: "সিরাজগঞ্জ", nameEn: "Sirajganj", lat: 24.4534, lng: 89.7007 },
    ],
  },
  {
    slug: "rangpur",
    nameBn: "রংপুর",
    nameEn: "Rangpur",
    districts: [
      { slug: "dinajpur", nameBn: "দিনাজপুর", nameEn: "Dinajpur", lat: 25.6217, lng: 88.6355 },
      { slug: "gaibandha", nameBn: "গাইবান্ধা", nameEn: "Gaibandha", lat: 25.3288, lng: 89.5281 },
      { slug: "kurigram", nameBn: "কুড়িগ্রাম", nameEn: "Kurigram", lat: 25.8054, lng: 89.6362 },
      { slug: "lalmonirhat", nameBn: "লালমনিরহাট", nameEn: "Lalmonirhat", lat: 25.9923, lng: 89.2847 },
      { slug: "nilphamari", nameBn: "নীলফামারী", nameEn: "Nilphamari", lat: 25.9318, lng: 88.856 },
      { slug: "panchagarh", nameBn: "পঞ্চগড়", nameEn: "Panchagarh", lat: 26.3411, lng: 88.5542 },
      { slug: "rangpur", nameBn: "রংপুর", nameEn: "Rangpur", lat: 25.7439, lng: 89.2752 },
      { slug: "thakurgaon", nameBn: "ঠাকুরগাঁও", nameEn: "Thakurgaon", lat: 26.0337, lng: 88.4617 },
    ],
  },
  {
    slug: "barishal",
    nameBn: "বরিশাল",
    nameEn: "Barishal",
    districts: [
      { slug: "barguna", nameBn: "বরগুনা", nameEn: "Barguna", lat: 22.1592, lng: 90.1256 },
      { slug: "barishal", nameBn: "বরিশাল", nameEn: "Barishal", lat: 22.701, lng: 90.3535 },
      { slug: "bhola", nameBn: "ভোলা", nameEn: "Bhola", lat: 22.6859, lng: 90.6482 },
      { slug: "jhalokati", nameBn: "ঝালকাঠি", nameEn: "Jhalokati", lat: 22.6406, lng: 90.1987 },
      { slug: "patuakhali", nameBn: "পটুয়াখালী", nameEn: "Patuakhali", lat: 22.3596, lng: 90.3299 },
      { slug: "pirojpur", nameBn: "পিরোজপুর", nameEn: "Pirojpur", lat: 22.5841, lng: 89.972 },
    ],
  },
  {
    slug: "sylhet",
    nameBn: "সিলেট",
    nameEn: "Sylhet",
    districts: [
      { slug: "habiganj", nameBn: "হবিগঞ্জ", nameEn: "Habiganj", lat: 24.3749, lng: 91.4155 },
      { slug: "moulvibazar", nameBn: "মৌলভীবাজার", nameEn: "Moulvibazar", lat: 24.4829, lng: 91.7774 },
      { slug: "sunamganj", nameBn: "সুনামগঞ্জ", nameEn: "Sunamganj", lat: 25.0658, lng: 91.395 },
      { slug: "sylhet", nameBn: "সিলেট", nameEn: "Sylhet", lat: 24.8949, lng: 91.8687 },
    ],
  },
  {
    slug: "mymensingh",
    nameBn: "ময়মনসিংহ",
    nameEn: "Mymensingh",
    districts: [
      { slug: "jamalpur", nameBn: "জামালপুর", nameEn: "Jamalpur", lat: 24.9375, lng: 89.9378 },
      { slug: "mymensingh", nameBn: "ময়মনসিংহ", nameEn: "Mymensingh", lat: 24.7471, lng: 90.4203 },
      { slug: "netrokona", nameBn: "নেত্রকোনা", nameEn: "Netrokona", lat: 24.871, lng: 90.7279 },
      { slug: "sherpur", nameBn: "শেরপুর", nameEn: "Sherpur", lat: 25.0205, lng: 90.0153 },
    ],
  },
];

async function main() {
  let districtCount = 0;

  for (const div of divisionsData) {
    const division = await prisma.division.upsert({
      where: { slug: div.slug },
      update: { nameBn: div.nameBn, nameEn: div.nameEn },
      create: {
        slug: div.slug,
        nameBn: div.nameBn,
        nameEn: div.nameEn,
      },
    });

    for (const dist of div.districts) {
      await prisma.district.upsert({
        where: { slug: dist.slug },
        update: {
          nameBn: dist.nameBn,
          nameEn: dist.nameEn,
          lat: dist.lat,
          lng: dist.lng,
          divisionId: division.id,
        },
        create: {
          slug: dist.slug,
          nameBn: dist.nameBn,
          nameEn: dist.nameEn,
          lat: dist.lat,
          lng: dist.lng,
          divisionId: division.id,
        },
      });
      districtCount++;
    }
  }

  console.log(`Seeded ${divisionsData.length} divisions and ${districtCount} districts.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });