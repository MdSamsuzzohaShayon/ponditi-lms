/**
 * AddResourceModal — accessible modal dialog for adding a new resource.
 *
 * - Closes on Escape key, on backdrop click, and on close button.
 * - Renders fields defined by the `fields` prop (text/email/password/select/tel/number).
 * - Submits the form values to `onSubmit(values)`; disables submit while pending.
 * - Surfaces inline error alerts when submission fails.
 *
 * Uses Bootstrap 5 utility classes for layout + brand CSS classes for accents.
 */
import { FormEvent, KeyboardEvent, memo, useEffect, useState } from 'react';

export type AddFieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'tel'
  | 'number'
  | 'select';

export interface AddFieldConfig {
  name: string;
  label: string;
  type: AddFieldType;
  required?: boolean;
  placeholder?: string;
  defaultValue?: string;
  options?: { value: string; label: string }[];
  helpText?: string;
}

interface AddResourceModalProps {
  open: boolean;
  title: string;
  fields: readonly AddFieldConfig[];
  styles: Record<string, string>;
  submitLabel?: string;
  /** Async submit; resolves on success, throws on error. */
  onSubmit: (values: Record<string, string>) => Promise<void>;
  onClose: () => void;
}

const AddResourceModal = memo(function AddResourceModal({
  open,
  title,
  fields,
  styles,
  submitLabel = 'Save',
  onSubmit,
  onClose,
}: AddResourceModalProps) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Reset internal state whenever the modal opens.
  useEffect(() => {
    if (open) {
      const initial: Record<string, string> = {};
      for (const f of fields) {
        initial[f.name] = f.defaultValue ?? '';
      }
      setValues(initial);
      setError(null);
      setSubmitting(false);
    }
  }, [open, fields]);

  // Lock body scroll + close on Escape while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape' && !submitting) onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose, submitting]);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit(values);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save');
    } finally {
      setSubmitting(false);
    }
  };

  const onBackdropClick = () => {
    if (!submitting) onClose();
  };

  return (
    <div
      className={styles.modal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-resource-title"
      onMouseDown={onBackdropClick}
    >
      <div
        className={styles.modalDialog}
        onMouseDown={(e: React.MouseEvent) => e.stopPropagation()}
      >
        <header className={styles.modalHeader}>
          <h2 id="add-resource-title" className={styles.modalTitle}>
            {title}
          </h2>
          <button
            type="button"
            className={styles.modalClose}
            aria-label="Close modal"
            onClick={onClose}
            disabled={submitting}
          >
            <i className="bi bi-x-lg" aria-hidden="true" />
          </button>
        </header>
        <form onSubmit={handleSubmit}>
          <div className={styles.modalBody}>
            {error && (
              <div className={`${styles.inlineAlert} ${styles.inlineAlertError}`} role="alert">
                <i className="bi bi-exclamation-triangle-fill mt-1" aria-hidden="true" />
                <div>{error}</div>
              </div>
            )}
            {fields.map((f) => (
              <div key={f.name} className="mb-3">
                <label htmlFor={`field-${f.name}`} className={styles.formLabelBrand}>
                  {f.label}
                  {f.required && <span className="text-danger ms-1">*</span>}
                </label>
                {f.type === 'select' ? (
                  <select
                    id={`field-${f.name}`}
                    className={styles.formControlBrand}
                    value={values[f.name] ?? ''}
                    onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
                    required={f.required}
                  >
                    <option value="">— Select —</option>
                    {f.options?.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={`field-${f.name}`}
                    type={f.type}
                    className={styles.formControlBrand}
                    placeholder={f.placeholder}
                    value={values[f.name] ?? ''}
                    onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
                    required={f.required}
                    autoComplete="off"
                  />
                )}
                {f.helpText && (
                  <small className="text-muted d-block mt-1">{f.helpText}</small>
                )}
              </div>
            ))}
          </div>
          <footer className={styles.modalFooter}>
            <button
              type="button"
              className="btn btn-light"
              onClick={onClose}
              disabled={submitting}
              style={{ borderRadius: 'var(--radius-pill)', padding: '0.5rem 1.25rem' }}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-brand" disabled={submitting}>
              {submitting ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  />
                  Saving…
                </>
              ) : (
                <>
                  <i className="bi bi-check-lg me-1" aria-hidden="true" />
                  {submitLabel}
                </>
              )}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
});

export default AddResourceModal;