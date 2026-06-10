import { describe, expect, it } from "vitest";
import { Role } from "@/generated/prisma/enums";
import { atLeast, can } from "@/lib/permissions";

describe("role permissions", () => {
  it("allows owners to manage billing and members", () => {
    expect(can(Role.OWNER, "billing:manage")).toBe(true);
    expect(can(Role.OWNER, "members:manage")).toBe(true);
  });

  it("does not allow members to manage billing", () => {
    expect(can(Role.MEMBER, "billing:manage")).toBe(false);
  });

  it("compares role hierarchy", () => {
    expect(atLeast(Role.ADMIN, Role.MEMBER)).toBe(true);
    expect(atLeast(Role.VIEWER, Role.MEMBER)).toBe(false);
  });
});
