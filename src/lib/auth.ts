import { expo } from "@better-auth/expo";
import { createClient } from "@libsql/client/web";
import { betterAuth } from "better-auth";
import { Kysely } from "kysely";

import { LibsqlWebDialect } from "@/lib/libsql-web-dialect";

const databaseUrl = process.env.TURSO_DATABASE_URL;
const baseURL = process.env.BETTER_AUTH_URL ?? "http://localhost:8081";
// Reddit OAuth is disabled until Reddit grants API/app preapproval.
// const redditClientId = process.env.REDDIT_CLIENT_ID;
// const redditClientSecret = process.env.REDDIT_CLIENT_SECRET;
// const hasRedditCredentials = Boolean(redditClientId && redditClientSecret);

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
  baseURL,
  trustedOrigins: [
    baseURL,
    "redditmaps://",
    "redditmaps://*",
    ...(process.env.NODE_ENV === "development"
      ? ["exp://", "exp://**", "exp://192.168.*.*:*/**", "http://localhost:8081"]
      : []),
  ],
  // socialProviders: {
  //   ...(hasRedditCredentials
  //     ? {
  //         reddit: {
  //           clientId: redditClientId!,
  //           clientSecret: redditClientSecret!,
  //           redirectURI: `${baseURL}/api/auth/callback/reddit`,
  //           duration: "permanent",
  //         },
  //       }
  //     : {}),
  // },
  emailAndPassword: {
    enabled: true,
  },
  plugins: [expo()],
});
