import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

const N = 2 ** 15, r = 8, p = 3; // about 32 MB per check

const derive = (password: string, salt: Buffer) =>
  new Promise<Buffer>((resolve, reject) =>
    scrypt(password.normalize("NFKC"), salt, 32, { N, r, p, maxmem: 64 * 1024 * 1024 }, (e, key) => (e ? reject(e) : resolve(key))),
  );

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  return `${salt.toString("base64")}:${(await derive(password, salt)).toString("base64")}`;
}

/** Takes the same time when there is no stored password, so it doesn't reveal which emails have accounts. */
export async function checkPassword(password: string, stored: string | null | undefined) {
  const [salt, key] = (stored ?? "").split(":").map((s) => Buffer.from(s, "base64"));
  const got = await derive(password, stored ? salt : Buffer.alloc(16));
  return Boolean(stored) && key.length === got.length && timingSafeEqual(got, key);
}
