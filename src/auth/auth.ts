import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { PrismaClient } from "../../generated/prisma/client";
import { PrismaPg } from '@prisma/adapter-pg';
import { openAPI } from "better-auth/plugins";
import { config } from "dotenv";


config()
const pgAdapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,

});
const prisma = new PrismaClient({ adapter: pgAdapter });
export const auth = betterAuth({
  database: prismaAdapter(prisma, {

    provider: "postgresql",
  }),
  emailAndPassword: { enabled: true },
  emailVerification: { sendOnSignUp: true },

  plugins: [
    openAPI()
  ]
});
