import { NextRequest, NextResponse } from "next/server";

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const secretPath = process.env.ADMIN_PATH;

  if (secretPath && pathname === `/${secretPath}`) {
    const url = req.nextUrl.clone();
    url.pathname = "/panel";
    return NextResponse.rewrite(url);
  }
  // /panel সরাসরি খোলা যাবে না
  if (pathname === "/panel" || pathname.startsWith("/panel/")) {
    return NextResponse.rewrite(new URL("/not-found-page", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|images/|favicon.ico).*)"],
};