import { db } from "./client";
import { user, passkey, session, account } from "./schema";

async function main() {
  console.log("=== Users ===");
  const users = await db.select().from(user);
  console.log(users);

  console.log("\n=== Passkeys ===");
  const passkeys = await db.select().from(passkey);
  console.log(passkeys);

  console.log("\n=== Sessions ===");
  const sessions = await db.select().from(session);
  console.log(sessions);

  console.log("\n=== Accounts ===");
  const accounts = await db.select().from(account);
  console.log(accounts);

  process.exit(0);
}

main().catch(console.error);
