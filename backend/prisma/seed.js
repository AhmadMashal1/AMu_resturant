import "dotenv/config";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "@prisma/client";
import menuData from "../seed/seed.js";

const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const items = Object.entries(menuData).flatMap(([category, categoryItems]) =>
  categoryItems.map((item) => ({
    category,
    name: item.name,
    description: item.description || "",
    price: item.price === '' || item.price == null ? 0 : item.price,
    priceOptions: item.priceOptions || undefined,
    imageTag: item.image_tag || null,
    imageUrl: item.imageUrl || null,
  })),
);

async function main() {
  for (const item of items) {
    await prisma.menuItem.upsert({
      where: {
        category_name: {
          category: item.category,
          name: item.name,
        },
      },
      create: item,
      update: item,
    });
  }

  console.log(`Seeded ${items.length} menu items.`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
