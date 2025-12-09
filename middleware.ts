export const runtime = "nodejs";

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyJwt } from "./lib/jwt";
import { JwtPayload } from "jsonwebtoken";

const whitelist: Record<string, string[]> = {
  "/api/auth/login": ["anon"],
  "/api/auth/logout": ["student", "instructor", "admin"],
  "/api/courses": ["student"],
  "/api/courses/purchase-order": ["student"],
  "/api/courses/complete-purchase": ["student"],
  "/api/notifications": ["instructor"],
  "/api/live-lessons": ["student"],
  "/login": ["anon"],
  "/logout": ["student", "instructor", "admin"],
  "/dashboard/student": ["student"],
  "/dashboard/instructor": ["instructor"],
  "/dashboard/admin": ["admin"],
};

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const token = req.cookies.get("token")?.value ?? null;
  const user = token ? (verifyJwt(token) as JwtPayload) : null;
  const role = user?.role; // "student" | "instructor" | "admin" | undefined
  const roleStr = role ?? "anon";

  const path = url.pathname;
  const isApi = path.startsWith("/api");

  if (!whitelist[path]) {
    if (user) {
      return NextResponse.redirect(new URL(`/dashboard/${role}`, req.url));
    } else {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  } else {
    if (whitelist[path].includes(roleStr)) {
      return NextResponse.next();
    } else {
      if (!isApi) {
        if (user) {
          return NextResponse.redirect(new URL(`/dashboard/${role}`, req.url));
        } else {
          return NextResponse.redirect(new URL("/login", req.url));
        }
      } else {
        return new NextResponse("Unauthorized", { status: 403 });
      }
    }
  }
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
