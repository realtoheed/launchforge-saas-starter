import { describe, expect, it } from "vitest";
import { createApiKey, createToken, hashToken } from "@/lib/crypto";

describe("crypto helpers", () => {
  it("creates URL-safe random tokens", () => {
    const token = createToken();
    expect(token).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(token.length).toBeGreaterThan(30);
  });

  it("hashes tokens deterministically without returning the secret", () => {
    const value = "lf_example";
    expect(hashToken(value)).toBe(hashToken(value));
    expect(hashToken(value)).not.toContain(value);
  });

  it("creates prefixed API keys and separate hashes", () => {
    const key = createApiKey();
    expect(key.secret).toMatch(/^lf_/);
    expect(key.prefix).toBe(key.secret.slice(0, 10));
    expect(key.hash).toHaveLength(64);
    expect(key.hash).not.toContain(key.secret);
  });
});
