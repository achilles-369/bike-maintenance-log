import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  console.log("Seeding database...");

  const bike = await prisma.bike.create({
    data: {
      modelName: "Ninja ZX-10R",
      deliveredOn: new Date("2024-05-01"),
      odometerAtDeliveryKm: 15000,
      currentOdometerKm: 23000,
    },
  });

  await prisma.maintenanceRecord.createMany({
    data: [
      {
        bikeId: bike.id,
        performedOn: new Date("2026-09-01"),
        odometerKm: 20000,
        workType: "oil_change",
        note: "オイル交換",
      },
      {
        bikeId: bike.id,
        performedOn: new Date("2026-10-01"),
        odometerKm: 22000,
        workType: "chain",
        note: "RKチェーン交換",
      },
      {
        bikeId: bike.id,
        performedOn: new Date("2026-10-01"),
        odometerKm: 22000,
        workType: "sprocket",
        note: "前後スプロケット交換",
      },
      {
        bikeId: bike.id,
        performedOn: new Date("2026-08-01"),
        odometerKm: 15610,
        workType: "battery",
        note: "バッテリー交換",
      },
    ],
  });

  console.log("Seed completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });