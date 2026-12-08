export const TOKEN_COOKIE_NAME = 'token';
export const REVALIDATE_INTERVAL_SECONDS = 3600;
import { UserRoleEnum } from '@/types';

export const LOGIN_PAGE = '/user/login';
export const ADMIN_HOME_PAGE = '/admin';
export const USER_HOME_PAGE = '/user/dashboard';

export const USER_ROLES: readonly UserRoleEnum[] = [UserRoleEnum.ADMIN, UserRoleEnum.TEACHER, UserRoleEnum.STUDENT];

export const PUBLIC_PAGES: readonly string[] = ['/', '/about', '/contact'];
export const UNAUTHENTICATED_PAGES: readonly string[] = ['/user/login', '/register', '/admin/login'];
export const AUTHENTICATED_PAGES: readonly string[] = ['/user/dashboard', '/profile', '/courses'];
export const ADMIN_PAGES: readonly string[] = ['/admin'];
