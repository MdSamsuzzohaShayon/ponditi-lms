/**
 * EmptyState — presentational block shown when a resource list is empty.
 * Includes a primary CTA so the user can immediately add the first item.
 */
import { memo } from 'react';

interface EmptyStateProps {
  icon: string;
  title: string;
  text: string;
  ctaLabel?: string;
  onCta?: () => void;
}

const EmptyState = memo(function EmptyState({
  icon,
  title,
  text,
  ctaLabel,
  onCta,
}: EmptyStateProps) {
  return (
    <div className="text-center py-5">
      <div
        className="d-inline-flex align-items-center justify-content-center mx-auto mb-4"
        style={{
          width: 96,
          height: 96,
          borderRadius: '50%',
          background: 'var(--tint-purple)',
          fontSize: '2.5rem',
          opacity: 0.7,
        }}
        aria-hidden="true"
      >
        <span role="img" aria-label={title}>
          {icon}
        </span>
      </div>
      <h3 className="h5 fw-bold mb-2" style={{ color: 'var(--ink)' }}>
        {title}
      </h3>
      <p className="text-muted mb-4 mx-auto" style={{ maxWidth: 420 }}>
        {text}
      </p>
      {ctaLabel && onCta && (
        <button type="button" className="btn btn-brand" onClick={onCta}>
          <i className="bi bi-plus-lg me-2" aria-hidden="true" />
          {ctaLabel}
        </button>
      )}
    </div>
  );
});

export default EmptyState;
