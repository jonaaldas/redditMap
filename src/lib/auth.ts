import { expo } from "@better-auth/expo";
import { createClient } from "@libsql/client/web";
import { betterAuth } from "better-auth";
import { Kysely } from "kysely";

import { LibsqlWebDialect } from "@/lib/libsql-web-dialect";

const databaseUrl = process.env.TURSO_DATABASE_URL;

if (!databaseUrl) {
  throw new Error("TURSO_DATABASE_URL is required");
}

const client = createClient({
  url: databaseUrl,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const db = new Kysely<any>({
  dialect: new LibsqlWebDialect(client),
});

export const auth = betterAuth({
  database: {
    db,
    type: "sqlite",
  },
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL ?? "http://localhost:8081",
  trustedOrigins: [
    process.env.BETTER_AUTH_URL ?? "http://localhost:8081",
    "redditmaps://",
    "redditmaps://*",
    ...(process.env.NODE_ENV === "development"
      ? ["exp://", "exp://**", "exp://192.168.*.*:*/**", "http://localhost:8081"]
      : []),
  ],
  emailAndPassword: {
    enabled: true,
  },
  plugins: [expo()],
});
