import { PrismaClient, ProjectStatus, InvoiceStatus, ProposalStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const client = await prisma.client.create({
    data: {
      name: "Hollis Group",
      company: "Hollis",
      status: "Active",
      contactEmail: "hello@hollisgroup.com",
      contactPhone: "+1 (415) 555-9821",
      address: "San Francisco, CA",
      projects: {
        create: [
          {
            name: "Website refresh",
            status: ProjectStatus.IN_PROGRESS,
            progress: 68,
          },
        ],
      },
      proposals: {
        create: [
          {
            title: "Growth initiative",
            status: ProposalStatus.SENT,
            total: 12500,
          },
        ],
      },
      invoices: {
        create: [
          {
            number: "INV-2941",
            status: InvoiceStatus.SENT,
            total: 12500,
            dueAt: new Date(),
            items: {
              create: [
                { description: "Discovery & strategy", quantity: 1, amount: 3200 },
                { description: "UX/UI design", quantity: 1, amount: 6500 },
                { description: "Build support", quantity: 1, amount: 2800 },
              ],
            },
          },
        ],
      },
    },
  });

  await prisma.client.create({
    data: {
      name: "Skyline Studio",
      company: "Skyline",
      status: "Active",
      contactEmail: "hello@skyline.studio",
      projects: {
        create: [
          {
            name: "Client portal",
            status: ProjectStatus.PLANNING,
            progress: 24,
          },
        ],
      },
    },
  });

  console.log("Seeded client:", client.name);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
