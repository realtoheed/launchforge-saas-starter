import { hash } from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is required");
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

async function main() {
  const passwordHash = await hash("launchforge123", 12);
  await db.user.upsert({
    where: { email: "demo@launchforge.dev" },
    update: {},
    create: {
      name: "Demo Founder",
      email: "demo@launchforge.dev",
      passwordHash,
      memberships: {
        create: {
          role: "OWNER",
          organization: {
            create: {
              name: "Demo Workspace",
              slug: "demo-workspace",
              subscription: { create: { status: "TRIALING" } },
              projects: {
                create: [
                  { name: "Customer portal", description: "A production-ready customer experience." },
                  { name: "Internal analytics", description: "Organization metrics and reporting." },
                ],
              },
            },
          },
        },
      },
    },
  });
  console.info("Seeded demo@launchforge.dev / launchforge123");
}

main().finally(() => db.$disconnect());
