import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Responsive modal shell used by the admin forms.
 * Mobile: bottom sheet. From sm up: centered card.
 * Rendered into document.body with z-100, so it sits above the sidebar (z-50) and top bar (z-30).
 * It does not close when the backdrop is clicked, so a half-filled form is never lost by accident.
 * Close it with the X button, a Cancel button or the Escape key.
 *
 * Props: open, onClose, title, description (optional), children
 */
const Modal = ({ open, onClose, title, description, children }) => {
  const dialogRef = useRef(null);
  const titleId = useId();

  // Lock page scroll and move focus into the modal
  useEffect(() => {
    if (!open) return undefined;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [open]);

  // Escape closes, Tab stays inside
  useEffect(() => {
    if (!open) return undefined;

    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose?.();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;

      const items = dialogRef.current.querySelectorAll(FOCUSABLE);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (e.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-100 flex items-end justify-center sm:items-center sm:p-4">
      <div aria-hidden="true" className="absolute inset-0 bg-patty-900/60 backdrop-blur-sm" />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl outline-none sm:max-w-2xl sm:rounded-2xl"
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-bun-200 p-5 sm:p-6">
          <div>
            <h2 id={titleId} className="text-xl font-bold text-patty-800 sm:text-2xl">
              {title}
            </h2>
            {description && <p className="mt-1 text-sm text-patty-700">{description}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-2 -mt-1 shrink-0 rounded-full p-2 text-xl text-patty-800 transition hover:bg-bun-200 focus-visible:outline-2 focus-visible:outline-ketchup-500"
          >
            <FiX />
          </button>
        </div>

        {children}
      </div>
    </div>,
    document.body
  );
};

export default Modal;
