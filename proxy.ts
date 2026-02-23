import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ONBOARDING_PATHS = ["/onboarding"];
const PUBLIC_PATHS = ["/", "/login", "/signup"];

export function proxy(request: NextRequest) {
  if (process.env.NEXT_PUBLIC_ONBOARDING_ENABLED !== "true") {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  // Allow public paths and onboarding paths through
  if (
    PUBLIC_PATHS.some((p) => pathname === p) ||
    ONBOARDING_PATHS.some((p) => pathname.startsWith(p))
  ) {
    return NextResponse.next();
  }

  // Check for onboarding_complete cookie
  const isComplete = request.cookies.get("onboarding_complete")?.value === "true";

  if (!isComplete) {
    return NextResponse.redirect(new URL("/onboarding/role", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
