/**
 * DeleteButton — small inline delete button with confirm-and-pending states.
 *
 * - First click arms confirmation ("Sure?"); clicking again triggers onDelete.
 * - Clicking anywhere outside resets to idle.
 * - Disables itself while the DELETE request is in-flight; surfaces errors
 *   via onError callback (caller typically renders an inline alert).
 */
import { memo, useEffect, useRef, useState } from 'react';

interface DeleteButtonProps {
  onDelete: () => Promise<void>;
  onError?: (message: string) => void;
  /** Optional label override; defaults to compact trash icon only. */
  label?: string;
  /** Show "Delete" text next to icon (default true). */
  showLabel?: boolean;
}

const DeleteButton = memo(function DeleteButton({
  onDelete,
  onError,
  label = 'Delete',
  showLabel = true,
}: DeleteButtonProps) {
  const [armed, setArmed] = useState(false);
  const [pending, setPending] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement>(null);

  // Reset armed state when clicking outside.
  useEffect(() => {
    if (!armed) return;
    const onClickAway = (e: globalThis.MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) {
        setArmed(false);
      }
    };
    document.addEventListener('mousedown', onClickAway);
    return () => document.removeEventListener('mousedown', onClickAway);
  }, [armed]);

  const handleClick = async () => {
    if (pending) return;
    if (!armed) {
      setArmed(true);
      return;
    }
    setPending(true);
    try {
      await onDelete();
      setArmed(false);
    } catch (err) {
      onError?.(err instanceof Error ? err.message : 'Failed to delete');
      setArmed(false);
    } finally {
      setPending(false);
    }
  };

  return (
    <span ref={wrapperRef} className="d-inline-flex">
      <button
        type="button"
        className="btn btn-danger-soft"
        onClick={handleClick}
        disabled={pending}
        aria-label={`${label}${armed ? ' — click again to confirm' : ''}`}
      >
        {pending ? (
          <span
            className="spinner-border spinner-border-sm"
            role="status"
            aria-hidden="true"
          />
        ) : (
          <i className={`bi ${armed ? 'bi-exclamation-triangle-fill' : 'bi-trash'}`} aria-hidden="true" />
        )}
        {showLabel && (
          <span className="ms-1">{pending ? '' : armed ? 'Confirm?' : label}</span>
        )}
      </button>
    </span>
  );
});

export default DeleteButton;