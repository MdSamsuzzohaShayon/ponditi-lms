/**
 * Server Component — Admin Dashboard entry.
 *
 * Pattern follows Next.js 16 fetching docs:
 *   https://nextjs.org/docs/app/getting-started/fetching-data
 *
 * Strategy:
 *   - Each fetch is wrapped in React.cache() (in @/lib/api) so dedup happens
 *     across the render pass.
 *   - Promise.all parallelizes the 4 network calls.
 *   - next: { revalidate: 60s } enables Data Cache (ISR) so a single backend
 *     miss doesn't slow every page load.
 *   - Each fetch returns [] on failure, so the page never throws — the dashboard
 *     just shows empty states with Add buttons.
 */

import AdminDashboard from '@/components/admin/AdminDashboard';
import { fetchAdminDashboardData } from '@/lib/api';
import s from '@/styles/HomePage.module.scss';

// Force dynamic rendering — admin data is mutable, never fully static.
export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const initialData = await fetchAdminDashboardData();

  return <AdminDashboard initialData={initialData} styles={s} />;
}


// https://chat.z.ai/c/737e12bd-d4e3-4085-b494-fb4b33048be2
