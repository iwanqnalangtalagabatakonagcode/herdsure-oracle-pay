import { prisma } from "./prisma.js";

await prisma.paymentRecord.upsert({
  where: { externalId: "demo-herdsure-oracle-pay" },
  update: {},
  create: {
    externalId: "demo-herdsure-oracle-pay",
    owner: "GDEMO",
    target: 1000000,
    status: "seeded",
    projectName: "HerdSure Oracle Pay",
  },
});

console.log("Seeded HerdSure Oracle Pay");
await prisma.$disconnect();
