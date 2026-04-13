import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only protect /admin/* routes (not /admin itself and not /api/admin/login)
  const isAdminSubRoute =
    pathname.startsWith("/admin/") &&
    !pathname.startsWith("/api/admin/login");

  if (!isAdminSubRoute) {
    return NextResponse.next();
  }

  const session = request.cookies.get("admin_session")?.value;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!session || !adminPassword || session !== adminPassword) {
    const loginUrl = new URL("/admin", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path+"],
};
