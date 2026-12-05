/**
 * Typed server-side fetch helpers for the admin dashboard.
 *
 * Pattern follows Next.js 16 fetching docs:
 *   https://nextjs.org/docs/app/getting-started/fetching-data
 *
 * Each helper:
 *   - Uses React.cache() to dedupe identical requests in a single render pass
 *   - Passes `next: { revalidate }` to enable Data Cache (ISR)
 *   - Catches network errors and returns an empty array so the page never crashes
 */

import { cache } from 'react';
import { cookies } from 'next/headers';
import { BACKEND_URL, REVALIDATE_INTERVAL_SECONDS } from '@/config/keys';
import type {
  IClassType,
  IClassTypesResponse,
  ISubject,
  ISubjectsResponse,
  ITuitionm,
  ITuitionmsResponse,
  ICustomer,
  IUsersResponse,
} from '@/types';

const FETCH_OPTIONS = {
  next: { revalidate: REVALIDATE_INTERVAL_SECONDS },
} as const;

/**
 * Builds a Cookie header from ALL cookies available to the server,
 * including httpOnly ones. `cookies().toString()` serializes the whole
 * cookie store in `name=value; name2=value2` form.
 */
const getCookieHeader = async (): Promise<string> => {
  const cookieStore = await cookies();
  return cookieStore.toString();
};

/**
 * Wraps fetch + JSON parse in a typed helper.
 * Returns null on any failure so callers can fall back to [].
 */
async function safeFetch<T>(url: string): Promise<T | null> {
  const cookieHeader = await getCookieHeader();

  if (!cookieHeader) {
    console.error(`[admin] fetch ${url} skipped: no cookies present`);
    return null;
  }

  try {
    const res = await fetch(url, {
      headers: { Cookie: cookieHeader },
      ...FETCH_OPTIONS,
    });

    if (!res.ok) {
      console.error(`[admin] fetch ${url} failed: HTTP ${res.status}`);
      return null;
    }
    return (await res.json()) as T;
  } catch (err) {
    console.error(`[admin] fetch ${url} threw:`, err);
    return null;
  }
}

export const fetchMediums = cache(async (): Promise<ITuitionm[]> => {
  const data = await safeFetch<ITuitionmsResponse>(`${BACKEND_URL}/api/tuitionm/all`);
  return data?.tuitionms ?? [];
});

export const fetchClassTypes = cache(async (): Promise<IClassType[]> => {
  const data = await safeFetch<IClassTypesResponse>(`${BACKEND_URL}/api/classtype/all`);
  return data?.classTypes ?? [];
});

export const fetchSubjects = cache(async (): Promise<ISubject[]> => {
  const data = await safeFetch<ISubjectsResponse>(`${BACKEND_URL}/api/subject/all`);
  return data?.subjects ?? [];
});

export const fetchUsers = cache(async (): Promise<ICustomer[]> => {
  const data = await safeFetch<IUsersResponse>(`${BACKEND_URL}/api/user/all`);
  return data?.users ?? [];
});

/**
 * Fetches all four datasets in parallel.
 * Promise.all short-circuits on rejection — we pre-wrap each call so individual
 * failures don't break the others.
 */
export async function fetchAdminDashboardData() {
  const [mediums, classTypes, subjects, users] = await Promise.all([
    fetchMediums(),
    fetchClassTypes(),
    fetchSubjects(),
    fetchUsers(),
  ]);
  return { mediums, classTypes, subjects, users };
}
