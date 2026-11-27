import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();
async function main() {
  const email = (process.env.ADMIN_EMAIL || "cinnocent.me@gmail.com").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.length < 12 || password.startsWith("replace-this")) throw new Error("Set ADMIN_PASSWORD to a unique 12+ character password in .env before seeding.");
  await prisma.admin.upsert({ where: { email }, update: {}, create: { email, passwordHash: await bcrypt.hash(password, 12) } });
  for (const service of [
    { name: "Campaign planning", category: "Marketing", description: "Plan a transparent campaign for a real audience.", priceNgn: 5000 },
    { name: "Content calendar", category: "Content", description: "Build a practical organic publishing plan for your brand.", priceNgn: 3000 },
    { name: "Social account audit", category: "Strategy", description: "Review profile setup, messaging, accessibility, and growth opportunities.", priceNgn: 4000 }
  ]) if (!(await prisma.service.findFirst({ where: { name: service.name, tenantId: null } }))) await prisma.service.create({ data: service });
}
main().catch(e => { console.error(e); process.exitCode = 1; }).finally(() => prisma.$disconnect());
