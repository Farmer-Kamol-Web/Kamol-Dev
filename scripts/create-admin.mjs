import "dotenv/config";
import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline/promises";
import pg from "pg";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const lines = rl[Symbol.asyncIterator]();
async function ask(question) {
  process.stdout.write(question);
  return (await lines.next()).value ?? "";
}
const phone = (await ask("ফোন নম্বর: ")).trim();
const password = await ask("পাসওয়ার্ড (অন্তত ৮ অক্ষর): ");
rl.close();

if (!phone || password.length < 8) {
  console.error("ফোন দিন, আর পাসওয়ার্ড অন্তত ৮ অক্ষরের হতে হবে।");
  process.exit(1);
}

const salt = randomBytes(16).toString("hex");
const passwordHash = `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();
await client.query(
  `insert into "User" (phone, "passwordHash", role) values ($1, $2, 'SUPER_ADMIN')
   on conflict (phone) do update set "passwordHash" = $2, role = 'SUPER_ADMIN'`,
  [phone, passwordHash],
);
await client.end();
console.log("সুপার অ্যাডমিন তৈরি হয়েছে।");