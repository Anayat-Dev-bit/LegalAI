// import NextAuth from "next-auth";

// import { authConfig } from "@/app/(auth)/auth.config";

// export default NextAuth(authConfig).auth;

// export const config = {
//   matcher: ["/", "/:id", "/api/:path*", "/login", "/register"],
// };
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  const pathname = req.nextUrl.pathname;

  console.log("🔥 Middleware is running:", pathname, "| Token:", token);

  // If user accesses protected routes and there's no token, redirect
  const protectedRoutes = ["/pricing", "/plandetail", "/setting", "/history"];

  if (protectedRoutes.some((route) => pathname.startsWith(route)) && !token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/pricing", "/plandetail", "/setting", "/history"],
};
