/**
 * TabNav — pill-style tab navigation for the 4 admin tabs.
 *
 * Accessibility:
 *   role="tablist" on container
 *   role="tab" + aria-selected on each button
 *   keyboard: arrow-key navigation between tabs
 */
import { memo, KeyboardEvent } from 'react';
import { TAdminTabKey } from '@/types';
import { ADMIN_TABS } from '@/utils/staticData';

interface TabNavProps {
  active: TAdminTabKey;
  styles: Record<string, string>;
  onChange: (key: TAdminTabKey) => void;
}

const TabNav = memo(function TabNav({ active, styles, onChange }: TabNavProps) {
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const idx = ADMIN_TABS.findIndex((t) => t.key === active);
    const delta = e.key === 'ArrowRight' ? 1 : -1;
    const next = (idx + delta + ADMIN_TABS.length) % ADMIN_TABS.length;
    onChange(ADMIN_TABS[next].key);
  };

  return (
    <div
      className={styles.tabNav}
      role="tablist"
      aria-label="Admin resource tabs"
      onKeyDown={onKeyDown}
    >
      {ADMIN_TABS.map((tab) => {
        const isActive = tab.key === active;
        return (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`btn-ghost-brand ${isActive ? 'active' : ''}`}
            onClick={() => onChange(tab.key)}
            tabIndex={isActive ? 0 : -1}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
});

export default TabNav;