/**
 * ResourceTable<T> — generic, type-safe admin table.
 *
 * Responsibilities:
 *   - Render a Bootstrap-styled table from typed rows + column descriptors
 *   - Filter rows by a search query across user-declared search keys
 *   - Open an Add modal driven by a field config (text/email/select/etc.)
 *   - Render an inline Delete button per row
 *   - Show loading skeleton + empty state
 *
 * Type safety:
 *   T must extend IResourceItem (id + optional name/timestamps).
 *   Columns declare `key: keyof T` so the typed cell value is always safe to access.
 *
 * Mutations are delegated upward — the table never touches the network directly;
 * it calls `onAdd(values)` / `onDelete(id)` and lets the parent decide how to
 * refresh server data (typically `router.refresh()`).
 */
import { memo, ReactNode, useMemo, useState } from 'react';
import {
  IAdminTabConfig,
  IResourceItem,
  IColumn,
} from '@/types';
import EmptyState from './EmptyState';
import AddResourceModal, { AddFieldConfig } from './AddResourceModal';
import DeleteButton from './DeleteButton';



interface IResourceTableProps<T extends IResourceItem> {
  items: readonly T[];
  columns: readonly IColumn<T>[];
  styles: Record<string, string>;
  tab: IAdminTabConfig;
  /** Add-modal field descriptors — same shape every render, so memoize upstream. */
  addFields: readonly AddFieldConfig[];
  /** Search input placeholder + which T properties to match against. */
  searchPlaceholder?: string;
  searchKeys: readonly (keyof T)[];
  /** Mutation handlers — parent wires these to axios + router.refresh(). */
  onAdd: (values: Record<string, string>) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  /** Optional extra row action (e.g. Edit) rendered before the Delete button. */
  extraRowAction?: (item: T) => ReactNode;
  /** Loading state shown while initial server fetch is in flight. */
  loading?: boolean;
}

function ResourceTableInner<T extends IResourceItem>(
  props: IResourceTableProps<T>,
) {
  const {
    items,
    columns,
    styles,
    tab,
    addFields,
    searchPlaceholder = 'Search…',
    searchKeys,
    onAdd,
    onDelete,
    extraRowAction,
    loading = false,
  } = props;

  const [query, setQuery] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [tableError, setTableError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      searchKeys.some((k) => {
        const v = item[k];
        if (v == null) return false;
        return String(v).toLowerCase().includes(q);
      }),
    );
  }, [items, query, searchKeys]);

  const total = items.length;
  const shown = filtered.length;

  const handleAdd = async (values: Record<string, string>) => {
    try {
      await onAdd(values);
      setTableError(null);
    } catch (err) {
      throw err; // bubble to modal so its inline alert shows it
    }
  };

  const handleDelete = (id: number) => async () => {
    try {
      await onDelete(id);
      setTableError(null);
    } catch (err) {
      setTableError(err instanceof Error ? err.message : `Failed to delete ${tab.singularName.toLowerCase()}`);
    }
  };

  return (
    <div className={`${styles.tableCard} fade-up d2`}>
      <header className={styles.tableCardHeader}>
        <div className="d-flex flex-wrap align-items-center gap-3">
          <div>
            <div className="d-flex align-items-center gap-2 mb-1">
              <span className="section-badge" style={{ fontSize: '0.6875rem', padding: '0.25rem 0.625rem' }}>
                {tab.badge}
              </span>
              <span className="text-muted small">
                {shown === total ? `${total} ${tab.resourceName.toLowerCase()}` : `${shown} of ${total}`}
              </span>
            </div>
            <h2 className="h4 fw-bold mb-0" style={{ color: 'var(--ink)' }}>
              {tab.titlePrefix} <span className="text-gradient">{tab.titleAccent}</span>
            </h2>
          </div>
        </div>
        <div className="d-flex flex-wrap align-items-center gap-2">
          <div className={styles.searchWrap}>
            <i className={`bi bi-search ${styles.searchIcon}`} aria-hidden="true" />
            <input
              type="search"
              className={styles.searchInput}
              placeholder={searchPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={`Search ${tab.resourceName.toLowerCase()}`}
            />
          </div>
          <button type="button" className="btn btn-brand" onClick={() => setAddOpen(true)}>
            <i className="bi bi-plus-lg me-1" aria-hidden="true" />
            Add {tab.singularName}
          </button>
        </div>
      </header>

      {tableError && (
        <div className={`${styles.inlineAlert} ${styles.inlineAlertError} mx-3 mt-3`} role="alert">
          <i className="bi bi-exclamation-triangle-fill mt-1" aria-hidden="true" />
          <div>{tableError}</div>
        </div>
      )}

      <div className="scroll-area-brand">
        {loading ? (
          <TableSkeleton rows={5} cols={columns.length} />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon="🗂"
            title={query.trim() ? 'No matches found' : `No ${tab.resourceName.toLowerCase()} yet`}
            text={
              query.trim()
                ? `We couldn't find any ${tab.resourceName.toLowerCase()} matching "${query.trim()}". Try a different keyword.`
                : `There are no ${tab.resourceName.toLowerCase()} in the database yet. Add your first ${tab.singularName.toLowerCase()} to get started.`
            }
            ctaLabel={query.trim() ? undefined : `Add ${tab.singularName}`}
            onCta={query.trim() ? undefined : () => setAddOpen(true)}
          />
        ) : (
          <div className="table-responsive">
            <table className="table table-brand table-hover align-middle mb-0">
              <thead>
                <tr>
                  {columns.map((c) => (
                    <th
                      key={String(c.key)}
                      style={c.width ? { width: c.width } : undefined}
                      className={`${c.hideOnMobile ? 'd-none d-md-table-cell' : ''}`}
                      scope="col"
                    >
                      {c.label}
                    </th>
                  ))}
                  <th style={{ width: '160px' }} scope="col" className="text-end">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id}>
                    {columns.map((c) => {
                      const cellContent = c.render
                        ? c.render(item)
                        : (item[c.key] as ReactNode) ?? '—';
                      return (
                        <td
                          key={String(c.key)}
                          className={`${c.hideOnMobile ? 'd-none d-md-table-cell' : ''} ${c.className ?? ''}`}
                        >
                          {cellContent}
                        </td>
                      );
                    })}
                    <td className="text-end">
                      <div className="d-inline-flex align-items-center gap-2">
                        {extraRowAction?.(item)}
                        <DeleteButton onDelete={handleDelete(item.id)} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AddResourceModal
        styles={styles}
        open={addOpen}
        title={`Add ${tab.singularName}`}
        fields={addFields}
        submitLabel={`Add ${tab.singularName}`}
        onSubmit={handleAdd}
        onClose={() => setAddOpen(false)}
      />
    </div>
  );
}

/**
 * TableSkeleton — lightweight loading state mirroring the table column count.
 * Pure CSS — no animation framework needed.
 */
function TableSkeleton({ rows, cols }: { rows: number; cols: number }) {
  return (
    <div className="p-3">
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="d-flex gap-3 mb-3">
          {Array.from({ length: cols + 1 }).map((_, c) => (
            <div
              key={c}
              className="shimmer"
              style={{ height: 14, flex: 1, maxWidth: 220 }}
              aria-hidden="true"
            />
          ))}
        </div>
      ))}
      <span className="visually-hidden">Loading {cols}-column table…</span>
    </div>
  );
}

/**
 * memo with a custom comparator would be ideal, but the parent re-creates
 * the columns array every render. Wrapping in memo() at least skips re-renders
 * when item identity is stable.
 */
export const ResourceTable = memo(ResourceTableInner) as <T extends IResourceItem>(
  props: IResourceTableProps<T>,
) => React.ReactElement;

export default ResourceTable;