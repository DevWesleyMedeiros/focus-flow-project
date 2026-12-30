// middleware para validação de acesso. Com ele, eu posso proteger rotas privadas da aplicação, redirecionando usuários não autenticados para a página de login. O middleware verifica se o usuário possui um cookie de sessão válido antes de permitir o acesso às rotas privadas.

import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const isPrivatePath =
    request.nextUrl.pathname === "/" ||
    ["/tasks", "/history", "/ajuda", "/profile"].some((path) =>
      request.nextUrl.pathname.startsWith(path),
    );
  if (isPrivatePath && !request.cookies.has("backend_session"))
    return NextResponse.redirect(new URL("/login", request.url));
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
