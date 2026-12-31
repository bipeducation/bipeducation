import "server-only";
import mysql, { type Pool, type ResultSetHeader, type RowDataPacket } from "mysql2/promise";
import { hashPassword } from "./password";
import { cleanEmail } from "./rules";
import { migrations } from "./schema";

/** Without a database the website still works, and the course pages show the starter course. */
export const lmsOn = () => Boolean(process.env.DATABASE_URL);

type Value = string | number | boolean | Date | Buffer | null;

const shared = globalThis as typeof globalThis & { bipeDb?: Promise<Pool> };

function db() {
  shared.bipeDb ??= open().catch((e) => {
    shared.bipeDb = undefined; // try again on the next request
    throw e;
  });
  return shared.bipeDb;
}

async function open() {
  const pool = mysql.createPool({ uri: process.env.DATABASE_URL, timezone: "Z", charset: "utf8mb4", connectionLimit: 8 });
  try {
    await migrate(pool);
  } catch (e) {
    await pool.end();
    throw e;
  }
  return pool;
}

async function migrate(pool: Pool) {
  const c = await pool.getConnection();
  try {
    // Two servers starting together must not both create the tables.
    const [[lock]] = await c.query<RowDataPacket[]>("SELECT GET_LOCK('bipe_migrate', 60) AS ok");
    if (lock.ok !== 1) throw new Error("Could not get the database set-up lock");
    await c.query("CREATE TABLE IF NOT EXISTS migrations (id INT PRIMARY KEY)");
    const [[{ done }]] = await c.query<RowDataPacket[]>("SELECT COUNT(*) AS done FROM migrations");
    for (let i = done; i < migrations.length; i++) {
      for (const step of migrations[i]) await (typeof step === "string" ? c.query(step) : step(c));
      await c.query("INSERT INTO migrations VALUES (?)", [i]);
    }
    await addFirstAdmin(c);
  } finally {
    await c.query("DO RELEASE_LOCK('bipe_migrate')").catch(() => {});
    c.release();
  }
}

/** ADMIN_EMAIL and ADMIN_PASSWORD create the first administrator, and do nothing once there is one. */
async function addFirstAdmin(c: mysql.PoolConnection) {
  const email = cleanEmail(process.env.ADMIN_EMAIL);
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (!email || !password) return;
  const [admins] = await c.query<RowDataPacket[]>("SELECT id FROM users WHERE role = 'admin' LIMIT 1");
  if (admins.length) return;
  if (password.length < 12) {
    console.error("ADMIN_PASSWORD needs at least 12 characters. No administrator was created.");
    return;
  }
  await c.execute(
    "INSERT INTO users (name, email, password, role) VALUES ('Administrator', ?, ?, 'admin') ON DUPLICATE KEY UPDATE password = VALUES(password), role = 'admin'",
    [email, await hashPassword(password)],
  );
}

export async function rows<T>(sql: string, values: Value[] = []): Promise<T[]> {
  const [result] = await (await db()).query<RowDataPacket[]>(sql, values);
  return result as T[];
}

export async function row<T>(sql: string, values: Value[] = []): Promise<T | undefined> {
  return (await rows<T>(sql, values))[0];
}

/** For INSERT, UPDATE and DELETE. */
export async function run(sql: string, values: Value[] = []) {
  const [result] = await (await db()).query<ResultSetHeader>(sql, values);
  return result;
}
