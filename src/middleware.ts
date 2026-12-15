
import { NextRequest, NextResponse } from "next/server";

const OFFICIAL_DOMAIN = "docs.mrvggames.com";

export function middleware(request: NextRequest) {
  const hostname = request.nextUrl.hostname.toLowerCase();

  if (hostname.endsWith(".vercel.app")) {
    const destination = request.nextUrl.clone();

    destination.protocol = "https:";
    destination.hostname = OFFICIAL_DOMAIN;
    destination.port = "";

    return NextResponse.redirect(destination, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/:path*"
};
