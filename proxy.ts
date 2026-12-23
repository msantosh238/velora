// proxy.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  // Check if the auth-storage cookie exists
  const authCookie = request.cookies.get("auth-storage");
  const isAuthenticated = authCookie?.value === "authenticated";
  const { pathname } = request.nextUrl;

  // Public paths that don't require authentication
  const publicPaths = ["/login", "/register", "/forgot-password"];
  const isPublicPath = publicPaths.includes(pathname);

  // Protected paths that require authentication
  const protectedPaths = ["/profile", "/orders", "/checkout"];
  const isProtectedPath = protectedPaths.some((path) =>
    pathname.startsWith(path),
  );

  // ✅ Allow users to view products and landing page without auth
  // Only block access to protected paths

  // If authenticated and trying to access login/register, redirect to home
  if (isAuthenticated && isPublicPath) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // If NOT authenticated and trying to access protected paths, redirect to login
  if (!isAuthenticated && isProtectedPath) {
    const loginUrl = new URL("/login", request.url);
    // Add return URL to redirect back after login
    loginUrl.searchParams.set("returnUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/profile/:path*",
    "/orders/:path*",
    "/checkout/:path*",
    "/login",
    "/register",
    "/forgot-password",
  ],
};
