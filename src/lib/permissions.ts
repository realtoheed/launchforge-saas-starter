import { Role } from "@/generated/prisma/enums";

export const permissions = {
  OWNER: ["organization:delete", "billing:manage", "members:manage", "projects:write", "audit:read"],
  ADMIN: ["billing:manage", "members:manage", "projects:write", "audit:read"],
  MEMBER: ["projects:write"],
  VIEWER: [],
} satisfies Record<Role, string[]>;

export type Permission = (typeof permissions)[Role][number];

export function can(role: Role, permission: Permission) {
  return (permissions[role] as readonly string[]).includes(permission);
}

export function atLeast(role: Role, expected: Role) {
  const order: Role[] = [Role.VIEWER, Role.MEMBER, Role.ADMIN, Role.OWNER];
  return order.indexOf(role) >= order.indexOf(expected);
}
