import { withAuth, type NextRequestWithAuth } from "next-auth/middleware";
import type { NextFetchEvent, NextRequest } from "next/server";

const authProxy = withAuth({ pages: { signIn: "/login" } });

export default function proxy(request: NextRequest, event: NextFetchEvent) {
  return authProxy(request as NextRequestWithAuth, event);
}

export const config = {
  matcher: ["/dashboard/:path*", "/onboarding/:path*"],
};
