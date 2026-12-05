/**
 * AdminHeader — the canonical section header triplet:
 *   badge → title (with one gradient word) → subtitle
 *
 * Server component (no state). Left-aligned variant supported via `align="left"`.
 */
import { memo } from 'react';

interface AdminHeaderProps {
  badge: string;
  titlePrefix: string;
  titleAccent: string;
  subtitle: string;
  align?: 'center' | 'left';
}

const AdminHeader = memo(function AdminHeader({
  badge,
  titlePrefix,
  titleAccent,
  subtitle,
  align = 'left',
}: AdminHeaderProps) {
  const isCenter = align === 'center';
  return (
    <div className={isCenter ? 'text-center mb-4' : 'mb-4'}>
      <span className="section-badge">{badge}</span>
      <h1
        className="section-title mb-2"
        style={isCenter ? { margin: '0.75rem auto 0.5rem' } : { margin: '0.75rem 0 0.5rem' }}
      >
        {titlePrefix} <span className="text-gradient">{titleAccent}</span>
      </h1>
      <p className="section-subtitle" style={isCenter ? {} : { margin: 0 }}>
        {subtitle}
      </p>
    </div>
  );
});

export default AdminHeader;