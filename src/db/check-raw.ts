import { PGlite } from "@electric-sql/pglite";

async function main() {
  const client = new PGlite("./pglite-data");

  console.log("=== Users ===");
  const users = await client.query("SELECT * FROM \"user\"");
  console.log(users.rows);

  console.log("\n=== Passkeys ===");
  const passkeys = await client.query("SELECT * FROM passkey");
  console.log(passkeys.rows);

  console.log("\n=== Sessions ===");
  const sessions = await client.query("SELECT id, token, user_id FROM session");
  console.log(sessions.rows);

  await client.close();
  process.exit(0);
}

main().catch(console.error);
