/**
 * AdminDashboard — top-level client orchestrator.
 *
 * Receives the initial 4 datasets (server-fetched in page.tsx) and renders:
 *   1. Hero with badge + heading + subtitle + stat pills + decorations
 *   2. Tab navigation
 *   3. The active tab's <ResourceTable> with columns + add-field config
 *
 * Mutations:
 *   - addResource(tab, values):  POST {apiBase}/add        via axios
 *   - deleteResource(tab, id):   DELETE {apiBase}/delete/{id}  via axios
 *   Both call `router.refresh()` afterwards so the server-fetched data updates
 *   without losing client state (tab selection, search query, etc.).
 */
'use client';

import { memo, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
    TAdminTabKey,
    IClassType,
    ICustomer,
    IResourceItem,
    ISubject,
    ITuitionm,
    IColumn,
    IInitialData,
} from '@/types';
import { adminApi, extractErrorMessage } from '@/config/axios';
import { AddFieldConfig } from './AddResourceModal';
import { ADMIN_TABS } from '@/utils/staticData';
import ResourceTable from './ResourceTable';
import AdminDecorations from './AdminDecorations';
import TabNav from './TabNav';



interface AdminDashboardProps {
    initialData: IInitialData;
    styles: Record<string, string>;
}

const AdminDashboard = memo(function AdminDashboard({ initialData, styles }: AdminDashboardProps) {
    const router = useRouter();
    const [active, setActive] = useState<TAdminTabKey>('class-type'); // user said default = Class Type

    // ─── Mutation handlers (shared by all 4 tabs) ──────────────
    const addResource = async (apiBase: string, values: Record<string, string>) => {
        try {
            await adminApi.post(`${apiBase}/add`, values);
            router.refresh();
        } catch (err) {
            throw new Error(extractErrorMessage(err, 'Failed to add resource'));
        }
    };

    const deleteResource = async (apiBase: string, id: number) => {
        try {
            await adminApi.delete(`${apiBase}/delete/${id}`);
            router.refresh();
        } catch (err) {
            throw new Error(extractErrorMessage(err, 'Failed to delete resource'));
        }
    };

    // ─── Per-tab column + field descriptors (memoized once) ────
    const mediumColumns: readonly IColumn<ITuitionm>[] = useMemo(
        () => [
            { key: 'id', label: 'ID', width: '80px' },
            { key: 'name', label: 'Medium Name', render: (m) => <strong>{m.name}</strong> },
            {
                key: 'ClassTypes',
                label: 'Linked Class Types',
                hideOnMobile: true,
                render: (m) => <CountChip count={m.ClassTypes?.length ?? 0} label="class types" />,
            },
            {
                key: 'createdAt',
                label: 'Created',
                hideOnMobile: true,
                render: (m) => <DateChip value={m.createdAt} />,
            },
        ],
        [],
    );

    const classTypeColumns: readonly IColumn<IClassType>[] = useMemo(
        () => [
            { key: 'id', label: 'ID', width: '80px' },
            { key: 'name', label: 'Class Type', render: (c) => <strong>{c.name}</strong> },
            {
                key: 'Tuitionms',
                label: 'Mediums',
                hideOnMobile: true,
                render: (c) => <CountChip count={c.Tuitionms?.length ?? 0} label="mediums" />,
            },
            {
                key: 'Subjects',
                label: 'Subjects',
                hideOnMobile: true,
                render: (c) => <CountChip count={c.Subjects?.length ?? 0} label="subjects" />,
            },
            {
                key: 'createdAt',
                label: 'Created',
                hideOnMobile: true,
                render: (c) => <DateChip value={c.createdAt} />,
            },
        ],
        [],
    );

    const subjectColumns: readonly IColumn<ISubject>[] = useMemo(
        () => [
            { key: 'id', label: 'ID', width: '80px' },
            { key: 'name', label: 'Subject', render: (s) => <strong>{styles.name}</strong> },
            {
                key: 'ClassTypes',
                label: 'Linked Class Types',
                hideOnMobile: true,
                render: (s) => <CountChip count={styles.ClassTypes?.length ?? 0} label="class types" />,
            },
            {
                key: 'createdAt',
                label: 'Created',
                hideOnMobile: true,
                render: (s) => <DateChip value={styles.createdAt} />,
            },
        ],
        [],
    );

    const userColumns: readonly IColumn<ICustomer>[] = useMemo(
        () => [
            { key: 'id', label: 'ID', width: '64px' },
            {
                key: 'name',
                label: 'User',
                render: (u) => (
                    <div className="d-flex align-items-center gap-2">
                        <span className="avatar-circle">
                            {(u.name ?? 'U').slice(0, 1).toUpperCase()}
                        </span>
                        <div>
                            <div className="fw-semibold">{u.name ?? 'Unnamed'}</div>
                            <div className="text-muted small">{u.email ?? '—'}</div>
                        </div>
                    </div>
                ),
            },
            { key: 'role', label: 'Role', hideOnMobile: true, render: (u) => <span className="text-capitalize">{u.role ?? '—'}</span> },
            {
                key: 'profession',
                label: 'Profession',
                hideOnMobile: true,
                render: (u) => <span className="text-capitalize">{u.profession ?? '—'}</span>,
            },
            { key: 'phone', label: 'Phone', hideOnMobile: true, render: (u) => <span>{u.cc ? `+${u.cc} ` : ''}{u.phone ?? '—'}</span> },
            {
                key: 'isActive',
                label: 'Status',
                render: (u) => {
                    const active = String(u.isActive).toLowerCase() === 'true';
                    return (
                        <span className={`chip ${active ? 'chip-success' : 'chip-muted'}`}>
                            <span className="chip-dot" />
                            {active ? 'Active' : 'Inactive'}
                        </span>
                    );
                },
            },
            {
                key: 'isVerified',
                label: 'Verified',
                hideOnMobile: true,
                render: (u) =>
                    u.isVerified ? (
                        <span className="chip chip-success"><span className="chip-dot" />Yes</span>
                    ) : (
                        <span className="chip chip-warning"><span className="chip-dot" />Pending</span>
                    ),
            },
        ],
        [],
    );

    const simpleAddFields: readonly AddFieldConfig[] = useMemo(
        () => [
            {
                name: 'name',
                label: 'Name',
                type: 'text',
                required: true,
                placeholder: 'e.g. English, Bangla, Science…',
            },
        ],
        [],
    );

    const userAddFields: readonly AddFieldConfig[] = useMemo(
        () => [
            { name: 'name', label: 'Full Name', type: 'text', required: true, placeholder: 'Jane Doe' },
            { name: 'email', label: 'Email', type: 'email', required: true, placeholder: 'jane@example.com' },
            { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+8801…' },
            { name: 'cc', label: 'Country Code', type: 'text', placeholder: '880' },
            { name: 'password', label: 'Password', type: 'password', required: true },
            {
                name: 'gender',
                label: 'Gender',
                type: 'select',
                required: true,
                options: [
                    { value: 'male', label: 'Male' },
                    { value: 'female', label: 'Female' },
                    { value: 'other', label: 'Other' },
                ],
            },
            {
                name: 'role',
                label: 'Role',
                type: 'select',
                required: true,
                options: [
                    { value: 'admin', label: 'Admin' },
                    { value: 'teacher', label: 'Teacher' },
                    { value: 'student', label: 'Student' },
                ],
            },
            {
                name: 'profession',
                label: 'Profession',
                type: 'select',
                options: [
                    { value: 'teacher', label: 'Teacher' },
                    { value: 'student', label: 'Student' },
                    { value: 'admin', label: 'Admin' },
                ],
            },
        ],
        [],
    );

    console.log(initialData);


    const activeTab = ADMIN_TABS.find((t) => t.key === active)!;

    // ─── Render the active tab's table ─────────────────────────
    const renderActiveTable = () => {
        switch (active) {
            case 'medium':
                return (
                    <ResourceTable<ITuitionm>
                        items={initialData.mediums}
                        columns={mediumColumns}
                        styles={styles}
                        tab={activeTab}
                        addFields={simpleAddFields}
                        searchKeys={['name']}
                        searchPlaceholder="Search mediums…"
                        onAdd={(v) => addResource(activeTab.apiBase, v)}
                        onDelete={(id) => deleteResource(activeTab.apiBase, id)}
                    />
                );
            case 'class-type':
                return (
                    <ResourceTable<IClassType>
                        items={initialData.classTypes}
                        columns={classTypeColumns}
                        styles={styles}
                        tab={activeTab}
                        addFields={simpleAddFields}
                        searchKeys={['name']}
                        searchPlaceholder="Search class types…"
                        onAdd={(v) => addResource(activeTab.apiBase, v)}
                        onDelete={(id) => deleteResource(activeTab.apiBase, id)}
                    />
                );
            case 'subject':
                return (
                    <ResourceTable<ISubject>
                        items={initialData.subjects}
                        columns={subjectColumns}
                        styles={styles}
                        tab={activeTab}
                        addFields={simpleAddFields}
                        searchKeys={['name']}
                        searchPlaceholder="Search subjects…"
                        onAdd={(v) => addResource(activeTab.apiBase, v)}
                        onDelete={(id) => deleteResource(activeTab.apiBase, id)}
                    />
                );
            case 'users':
                return (
                    <ResourceTable<ICustomer>
                        items={initialData.users}
                        columns={userColumns}
                        tab={activeTab}
                        styles={styles}
                        addFields={userAddFields}
                        searchKeys={['name', 'email', 'phone', 'role']}
                        searchPlaceholder="Search by name, email, role…"
                        onAdd={(v) => addResource(activeTab.apiBase, v)}
                        onDelete={(id) => deleteResource(activeTab.apiBase, id)}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <div className={styles.page}>
            {/* ─── HERO ─────────────────────────────────────────── */}
            <section className={styles.hero}>
                <div className={styles.ambientOrb1} aria-hidden="true" />
                <div className={styles.ambientOrb2} aria-hidden="true" />
                <span className={`${styles.bgWord} ${styles.bgWordAdmin}`} aria-hidden="true">admin</span>
                <span className={`${styles.bgWord} ${styles.bgWordDashboard}`} aria-hidden="true">dashboard</span>
                <AdminDecorations styles={styles} />

                <div className="container-xl px-4 px-lg-5">
                    <div className={styles.heroContent}>
                        <div className="fade-up d1">
                            <span className={styles.helloBadge}>
                                <i className="bi bi-shield-lock" aria-hidden="true" />
                                Admin Console
                            </span>
                        </div>
                        <h1 className={`${styles.heroHeading} fade-up d2`}>
                            Manage Your <span className="text-gradient">Platform</span>
                        </h1>
                        <p className={`${styles.heroSub} fade-up d3`}>
                            Add, search and remove tuition mediums, class types, subjects and users —
                            all in one place. Changes propagate instantly across the platform.
                        </p>

                        {/* Stat pills row */}
                        <div className={`${styles.statBanner} fade-up d4`}>
                            <StatPillItem
                                icon={<i className="bi bi-translate" aria-hidden="true" />}
                                num={initialData.mediums.length}
                                label="Mediums"
                                bg="var(--tint-green)"
                                color="var(--brand-green)"
                            />
                            <StatPillItem
                                icon={<i className="bi bi-mortarboard" aria-hidden="true" />}
                                num={initialData.classTypes.length}
                                label="Class Types"
                                bg="var(--tint-purple)"
                                color="var(--brand-purple)"
                            />
                            <StatPillItem
                                icon={<i className="bi bi-journal-bookmark" aria-hidden="true" />}
                                num={initialData.subjects.length}
                                label="Subjects"
                                bg="var(--tint-yellow)"
                                color="#B7791F"
                            />
                            <StatPillItem
                                icon={<i className="bi bi-people" aria-hidden="true" />}
                                num={initialData.users.length}
                                label="Users"
                                bg="var(--tint-purple)"
                                color="var(--brand-purple)"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── TABS + ACTIVE TABLE ──────────────────────────── */}
            <section className="py-4 py-lg-5">
                <div className="container-xl px-4 px-lg-5">
                    <div className="d-flex flex-column gap-3">
                        <div className="d-flex justify-content-center justify-content-lg-start">
                            <TabNav active={active} onChange={setActive} styles={styles} />
                        </div>
                        {renderActiveTable()}
                    </div>
                </div>
            </section>

            <footer className={styles.footer}>
                <div className="container-xl px-4 px-lg-5">
                    Ponditi Admin · {new Date().getFullYear()} · All changes sync with the backend in real time.
                </div>
            </footer>
        </div>
    );
});

// ─── Helper subcomponents (file-local) ─────────────────────────

function StatPillItem({
    icon,
    num,
    label,
    bg,
    color,
}: {
    icon: React.ReactNode;
    num: number;
    label: string;
    bg: string;
    color: string;
}) {
    return (
        <div className="stat-pill">
            <div className="stat-pill-icon" style={{ background: bg, color }}>
                {icon}
            </div>
            <div>
                <div className="stat-pill-num">{num}</div>
                <div className="stat-pill-label">{label}</div>
            </div>
        </div>
    );
}

function CountChip({ count, label }: { count: number; label: string }) {
    return (
        <span className="chip chip-muted">
            <span className="chip-dot" />
            {count} {label}
        </span>
    );
}

function DateChip({ value }: { value?: string }) {
    if (!value) return <span>—</span>;
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return <span>—</span>;
    return (
        <span className="text-muted small">
            <i className="bi bi-calendar3 me-1" aria-hidden="true" />
            {d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' })}
        </span>
    );
}

// Type-only re-export so parent can statically reference the generic constraint.
export type { IResourceItem };

export default AdminDashboard;