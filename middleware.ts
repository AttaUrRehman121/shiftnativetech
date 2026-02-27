import { auth } from "@/lib/auth";

export default auth((req) => {
  const isAdmin = req.nextUrl.pathname.startsWith("/admin");
  const isLogin = req.nextUrl.pathname === "/admin/login";

  if (isAdmin && !isLogin && !req.auth) {
    return Response.redirect(new URL("/admin/login", req.url));
  }

  if (isLogin && req.auth) {
    return Response.redirect(new URL("/admin", req.url));
  }

  return undefined;
});

export const config = {
  matcher: ["/admin/:path*"],
};
