import { createHash, randomBytes } from "node:crypto";

export function createToken(bytes = 32) {
  return randomBytes(bytes).toString("base64url");
}

export function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export function createApiKey() {
  const secret = `lf_${createToken(24)}`;
  return {
    secret,
    prefix: secret.slice(0, 10),
    hash: hashToken(secret),
  };
}
