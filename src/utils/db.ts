import path from "path";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined;
};

const dbPath = path.join(process.cwd(), "prisma", "dev.db");

export const prisma =
    globalForPrisma.prisma ??
    new PrismaClient({
        datasourceUrl: `file:${dbPath}`,
    });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;


// async function main() {
//
// }
//
// main()
//     .then(async () => await prisma.$disconnect())
//     .catch(async (e) => {
//         console.log(e)
//         await prisma.$disconnect()
//         process.exit(1)
//     })