// proxy.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { IAuthTokenPayload, UserRoleEnum } from './types';
import { ADMIN_HOME_PAGE, ADMIN_PAGES, AUTHENTICATED_PAGES, LOGIN_PAGE, PUBLIC_PAGES, TOKEN_COOKIE_NAME, UNAUTHENTICATED_PAGES, USER_HOME_PAGE, USER_ROLES } from './utils/constants';
import { decodeAuthToken } from './utils/auth';



/* ------------------------- Pure helpers -------------------------- */

const isPathMatching = (pathname: string, route: string): boolean =>
    route === '/'
        ? pathname === '/'
        : pathname === route || pathname.startsWith(`${route}/`)

const isPathInRoutes = (pathname: string, routes: readonly string[]): boolean =>
    routes.some((route) => isPathMatching(pathname, route))



const getHomePageByRole = (role?: UserRoleEnum): string =>
    role && role === UserRoleEnum.ADMIN ? ADMIN_HOME_PAGE : USER_HOME_PAGE


/* ------------------------ Response helpers ----------------------- */

const redirectTo = (path: string, request: NextRequest): NextResponse =>
    NextResponse.redirect(new URL(path, request.url))

const redirectToLogin = (request: NextRequest, hadInvalidToken: boolean): NextResponse => {
    const response = redirectTo(LOGIN_PAGE, request)
    if (hadInvalidToken) response.cookies.delete(TOKEN_COOKIE_NAME)
    return response
}

/* ----------------------- Access rule handlers -------------------- */

const handleGuest = (
    pathname: string,
    request: NextRequest,
    hadInvalidToken: boolean
): NextResponse => {
    // Guests can always see login/register pages (both /login and /admin/login)
    if (isPathInRoutes(pathname, UNAUTHENTICATED_PAGES)) return NextResponse.next()

    const isProtectedPage =
        isPathInRoutes(pathname, AUTHENTICATED_PAGES) || isPathInRoutes(pathname, ADMIN_PAGES)

    return isProtectedPage ? redirectToLogin(request, hadInvalidToken) : NextResponse.next()
}

const handleLoggedInUser = (
    pathname: string,
    request: NextRequest,
    { role }: IAuthTokenPayload
): NextResponse => {
    // Rule 6: logged-in users should not see login/register
    if (isPathInRoutes(pathname, UNAUTHENTICATED_PAGES)) {
        return redirectTo(getHomePageByRole(role), request)
    }

    // Rule 7: non-admins cannot access admin pages
    if (isPathInRoutes(pathname, ADMIN_PAGES) && role !== UserRoleEnum.ADMIN) {
        return redirectTo(USER_HOME_PAGE, request)
    }

    // Rule 5: admins are sent to the admin area from user pages
    if (isPathInRoutes(pathname, AUTHENTICATED_PAGES) && role === UserRoleEnum.ADMIN) {
        return redirectTo(ADMIN_HOME_PAGE, request)
    }

    return NextResponse.next()
}

/* ------------------------------ Proxy ---------------------------- */

export function proxy(request: NextRequest): NextResponse {
    const { pathname } = request.nextUrl

    if (isPathInRoutes(pathname, PUBLIC_PAGES)) return NextResponse.next()

    const token = request.cookies.get(TOKEN_COOKIE_NAME)?.value
    const user = decodeAuthToken(token)

    // Rule 8: not logged in (or invalid/expired token)
    if (!user) return handleGuest(pathname, request, Boolean(token))

    return handleLoggedInUser(pathname, request, user)
}

export const config = {
    // Run on all pages except API routes, Next.js internals, and static files
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
}