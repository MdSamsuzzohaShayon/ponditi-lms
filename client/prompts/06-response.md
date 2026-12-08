Here is a complete, production-ready Toast Context system. It uses **Bootstrap 5.3** toast classes exactly as documented, manages the 40-second auto-dismissal via React state (ensuring perfect sync between UI and logic), and allows you to trigger toasts from absolutely anywhere in your app.

### 1. The Context & Provider (`lib/ToastContext.tsx`)

This file contains the context, the provider, and a custom hook. It handles the 40-second timer and cleanup automatically.

```tsx
'use client';

import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';

export type ToastType = 'success' | 'danger' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  toasts: Toast[];
  addToast: (message: string, type: ToastType) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timersRef = useRef<Map<string, NodeJS.Timeout>>(new Map());

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
  }, []);

  const addToast = useCallback((message: string, type: ToastType) => {
    const id = Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
    
    // Add new toast to state
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto-dismiss after 40 seconds (40,000 ms)
    const timer = setTimeout(() => {
      removeToast(id);
    }, 40000);
    
    timersRef.current.set(id, timer);
  }, [removeToast]);

  // Cleanup all timers on unmount to prevent memory leaks
  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => clearTimeout(timer));
    };
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <ToastContainer />
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

// ─────────────────────────────────────────────
//  TOAST CONTAINER (The single rendering component)
// ─────────────────────────────────────────────
const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToast();

  // Map custom types to Bootstrap 5.3 color classes
  const getBootstrapColor = (type: ToastType) => {
    switch (type) {
      case 'success': return 'success';
      case 'danger': return 'danger';
      case 'error': return 'danger'; // Bootstrap uses 'danger' for errors
      case 'warning': return 'warning';
      case 'info': return 'info';
      default: return 'secondary';
    }
  };

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container position-fixed top-0 end-0 p-3" style={{ zIndex: 1090 }}>
      {toasts.map((toast) => {
        const bsColor = getBootstrapColor(toast.type);
        return (
          <div
            key={toast.id}
            className={`toast show align-items-center text-bg-${bsColor} border-0 shadow-lg`}
            role="alert"
            aria-live="assertive"
            aria-atomic="true"
            // Bootstrap native autohide attributes (fallback/sync with React state)
            data-bs-autohide="true"
            data-bs-delay="40000"
          >
            <div className="d-flex w-100">
              <div className="toast-body fw-medium">
                {/* Optional: Add icons based on type */}
                {toast.type === 'success' && '✅ '}
                {toast.type === 'danger' && '⛔ '}
                {toast.type === 'warning' && '⚠️ '}
                {toast.type === 'info' && 'ℹ️ '}
                {toast.message}
              </div>
              <button 
                type="button" 
                className="btn-close btn-close-white me-2 m-auto" 
                onClick={() => removeToast(toast.id)} 
                aria-label="Close"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
```

---

### 2. How to Use It

#### Step A: Wrap your App with the Provider
Place the `ToastProvider` at the root of your application (e.g., in `app/layout.tsx` or `app/providers.tsx`) so it's available everywhere.

```tsx
// app/layout.tsx (or your root layout)
import { ToastProvider } from '@/lib/ToastContext';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ToastProvider>
          {children}
        </ToastProvider>
      </body>
    </html>
  );
}
```

#### Step B: Trigger a Toast from ANY Component
Import the `useToast` hook and call `addToast`.

```tsx
'use client';

import { useToast } from '@/lib/ToastContext';

export default function SomeFormComponent() {
  const { addToast } = useToast();

  const handleSubmit = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Show success toast
      addToast('Your profile has been updated successfully!', 'success');
    } catch (error) {
      // Show error/danger toast
      addToast('Failed to update profile. Please try again.', 'error');
      // or addToast('Something went wrong!', 'danger');
    }
  };

  return (
    <button onClick={handleSubmit} className="btn btn-primary">
      Save Changes
    </button>
  );
}
```

---

### 💡 Why this approach is optimal:

1. **Single Source of Truth**: The `ToastContainer` is rendered *only once* inside the `ToastProvider`. No matter how many components call `addToast`, there is only one DOM container managing them.
2. **True Bootstrap 5.3 Compliance**: Uses the exact classes from the docs: `.toast-container`, `.position-fixed`, `.top-0`, `.end-0`, `.toast`, `.text-bg-*`, and `.btn-close-white`.
3. **React-State Driven Auto-Dismiss**: While Bootstrap has `data-bs-delay`, relying solely on Bootstrap's JS in a React app can cause state desync (e.g., the toast disappears visually but remains in React state, or vice versa). Managing the `40000ms` timeout in React guarantees the UI and state stay perfectly synchronized.
4. **Memory Leak Prevention**: The `useRef` map ensures that if a user manually clicks the "X" close button, the 40-second timer for that specific toast is cleared, preventing phantom memory leaks.
5. **Type Safety**: TypeScript strictly enforces that only valid toast types (`success`, `danger`, `error`, `warning`, `info`) can be passed, mapping `error` seamlessly to Bootstrap's `danger` class.