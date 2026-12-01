import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FiCheckCircle, FiCheck, FiPhone } from "react-icons/fi";
import { FaConciergeBell } from "react-icons/fa";

const RING_RADIUS = 54;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;
const CALLED_RESET_MS = 60000; // the Call waiter button works again after 60 seconds

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const pad = (n) => String(n).padStart(2, "0");

/**
 * "Order placed" popup with a countdown timer and a Call waiter button.
 * The timer starts when the popup opens.
 *
 * Props:
 *  - open:         true to show the popup
 *  - onClose:      called when the user closes it (Done, backdrop click or Escape)
 *  - time:         waiting time in MINUTES (for example 15). The timer counts down from it.
 *  - orderId:      optional, shown as "Order #..."
 *  - onCallWaiter: optional async function called when Call waiter is clicked.
 *                  Throw an error to show the failure message.
 *  - contactPhone: optional, shown as "For order details, contact us on ..."
 *
 * Stacking: portal into document.body with z-100 (above navbar z-50 and cart bar z-40).
 */
const OrderPlaced = ({ open, onClose, time = 15, orderId, onCallWaiter, contactPhone }) => {
  const dialogRef = useRef(null);
  const totalSeconds = Math.max(1, Math.round(time * 60));

  const [remaining, setRemaining] = useState(totalSeconds);
  const [calling, setCalling] = useState(false);
  const [called, setCalled] = useState(false);
  const [callFailed, setCallFailed] = useState(false);

  // Countdown: starts when the popup opens. It uses the end time, so it stays correct
  // even if the browser slows the timer in a background tab.
  useEffect(() => {
    if (!open) return undefined;

    const end = Date.now() + totalSeconds * 1000;
    setRemaining(totalSeconds);

    const id = setInterval(() => {
      const left = Math.max(0, Math.round((end - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) clearInterval(id);
    }, 1000);

    return () => clearInterval(id);
  }, [open, totalSeconds]);

  // Reset the waiter button state whenever the popup closes
  useEffect(() => {
    if (!open) {
      setCalled(false);
      setCalling(false);
      setCallFailed(false);
    }
  }, [open]);

  // After a call, let the customer call again after a while
  useEffect(() => {
    if (!called) return undefined;
    const id = setTimeout(() => setCalled(false), CALLED_RESET_MS);
    return () => clearTimeout(id);
  }, [called]);

  // Lock page scroll and move focus into the popup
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

  // Escape closes, Tab stays inside the popup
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

  const handleCallWaiter = async () => {
    setCalling(true);
    setCallFailed(false);
    try {
      await onCallWaiter?.();
      setCalled(true);
    } catch {
      setCallFailed(true);
    } finally {
      setCalling(false);
    }
  };

  if (!open || typeof document === "undefined") return null;

  const done = remaining === 0;
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  const minutesLeft = Math.ceil(remaining / 60);
  const dashOffset = RING_LENGTH * (1 - remaining / totalSeconds);

  return createPortal(
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-patty-900/60 backdrop-blur-sm" />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-placed-heading"
        tabIndex={-1}
        className="relative max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-2xl bg-white px-5 py-7 text-center shadow-2xl outline-none sm:px-8 sm:py-9"
      >
        <FiCheckCircle aria-hidden="true" className="mx-auto text-5xl text-lettuce-600" />
        <h2 id="order-placed-heading" className="mt-3 text-2xl font-bold text-patty-800">
          Your order is placed
        </h2>
        {orderId && <p className="mt-1 text-sm font-medium text-patty-700">Order #{orderId}</p>}

        {/* Timer ring */}
        <div className="relative mx-auto mt-6 h-44 w-44 sm:h-48 sm:w-48" aria-hidden="true">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
            <circle cx="60" cy="60" r={RING_RADIUS} fill="none" strokeWidth="9" className="stroke-bun-200" />
            <circle
              cx="60"
              cy="60"
              r={RING_RADIUS}
              fill="none"
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={RING_LENGTH}
              strokeDashoffset={dashOffset}
              className={`transition-[stroke-dashoffset] duration-1000 ease-linear ${
                done ? "stroke-lettuce-600" : "stroke-ketchup-600"
              }`}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-extrabold tabular-nums text-patty-800 sm:text-5xl">
              {pad(minutes)}:{pad(seconds)}
            </span>
            <span className="mt-1 text-sm text-patty-700">{done ? "Time is up" : "min left"}</span>
          </div>
        </div>

        {/* Screen readers hear this once per minute, not every second */}
        <p role="status" className="sr-only">
          {done ? "Your order should be ready now." : `About ${minutesLeft} minutes left.`}
        </p>

        <p className="mx-auto mt-4 max-w-xs text-patty-700">
          {done
            ? "Your order should be ready now. Need anything? Call the waiter."
            : "Your food is being prepared. Need anything while you wait? Call the waiter."}
        </p>

        {/* Call waiter */}
        <button
          type="button"
          onClick={handleCallWaiter}
          disabled={calling || called}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-mustard-400 py-3 font-semibold text-patty-800 transition hover:bg-mustard-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mustard-500 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:bg-mustard-400"
        >
          {called ? (
            <FiCheck aria-hidden="true" className="text-xl" />
          ) : (
            <FaConciergeBell aria-hidden="true" className="text-xl" />
          )}
          {calling ? "Calling..." : called ? "Waiter is on the way" : "Call waiter"}
        </button>

        {callFailed && (
          <p role="alert" className="mt-2 text-sm text-ketchup-700">
            We could not reach the waiter. Please try again.
          </p>
        )}

        {contactPhone && (
          <div className="mt-5 rounded-xl border border-mustard-200 bg-mustard-50 p-4">
            <p className="text-sm text-patty-700">For order details, contact us on</p>
            <a
              href={`tel:${contactPhone.replace(/\s/g, "")}`}
              className="mt-1 inline-flex flex-wrap items-center justify-center gap-2 text-lg font-bold text-ketchup-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500"
            >
              <FiPhone aria-hidden="true" />
              {contactPhone}
            </a>
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-xl bg-ketchup-600 py-3 font-semibold text-white transition hover:bg-ketchup-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500"
        >
          Done
        </button>
      </div>
    </div>,
    document.body
  );
};

export default OrderPlaced;
