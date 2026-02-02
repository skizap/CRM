import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function middleware(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/analytics/:path*",
    "/settings/:path*",
    "/projects/:path*",
    "/clients/:path*",
    "/invoices/:path*",
    "/proposals/:path*",
  ],
};
