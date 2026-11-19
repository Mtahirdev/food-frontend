import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import pizza from "../assets/pizza.webp";

const BRAND = "FastBite"; // change to your brand name

/**
 * Shared layout for Login and Signup.
 * Mobile: small image banner on top, form below.
 * Desktop (lg+): image on the left half, form on the right half.
 */
export default function AuthLayout({ heading, text, children }) {
  return (
    <main className="grid min-h-screen bg-bun-100 lg:grid-cols-2">
      <aside className="relative h-40 overflow-hidden lg:h-auto">
        <img
          src={pizza}
          alt="Sliced BBQ chicken and pineapple pizza on a wooden board"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-t from-patty-900/90 via-patty-900/30 to-patty-900/10" />

        <div className="relative flex h-full flex-col justify-between p-5 lg:p-10">
          <span className="w-fit rounded-full bg-mustard-400 px-4 py-1.5 text-sm font-bold text-patty-800">
            {BRAND}
          </span>

          <div className="hidden max-w-md lg:block">
            <h2 className="text-4xl font-bold leading-tight text-bun-100">
              {heading}
            </h2>
            <p className="mt-3 text-lg text-bun-200">{text}</p>
          </div>
        </div>
      </aside>

      <section className="flex items-center justify-center px-4 py-8 sm:px-8 lg:py-12">
        <div className="w-full max-w-md rounded-2xl border border-bun-200 bg-white p-6 shadow-sm sm:p-8">
          {children}
        </div>
      </section>
    </main>
  );
}

/**
 * Input with a left icon. When type="password" it shows an eye button
 * that toggles between hidden and visible text.
 */
export function Field({
  label,
  name,
  type = "text",
  icon: Icon,
  error,
  hint,
  ...props
}) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";
  const id = `field-${name}`;
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-patty-800"
      >
        {label}
      </label>

      <div
        className={`flex items-center gap-2 rounded-xl border bg-white px-3 transition focus-within:ring-2 focus-within:ring-ketchup-500/30 ${
          error
            ? "border-ketchup-500"
            : "border-bun-200 focus-within:border-ketchup-500"
        }`}
      >
        <Icon aria-hidden="true" className="shrink-0 text-lg text-bun-500" />

        <input
          id={id}
          name={name}
          type={isPassword && visible ? "text" : type}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={describedBy}
          className="w-full bg-transparent py-3 text-patty-800 outline-none placeholder:text-patty-700/60"
          {...props}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            className="rounded-md p-1 text-patty-700 transition hover:text-ketchup-600 focus-visible:outline-2 focus-visible:outline-ketchup-500"
          >
            {visible ? (
              <FiEyeOff className="text-lg" />
            ) : (
              <FiEye className="text-lg" />
            )}
          </button>
        )}
      </div>

      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-sm text-ketchup-700"
        >
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-patty-700">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
