import { NextResponse, NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: "any-secret-123" });
  const { pathname } = req.nextUrl;

  const protectedPaths = ["/cart", "/checkout", "/allorders", "/wishlist"];

  const isProtected = protectedPaths.some((path) => pathname.startsWith(path));

  if (!token && isProtected) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (
    token &&
    (pathname.startsWith("/login") || pathname.startsWith("/register"))
  ) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/cart/:path*",
    "/checkout/:path*",
    "/allorders/:path*",
    "/wishlist/:path*",
    "/login",
    "/register",
  ],
};
