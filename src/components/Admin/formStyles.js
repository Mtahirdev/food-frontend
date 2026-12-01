// Shared class names for the admin forms, so every field looks the same.

export const labelClass = "mb-1.5 block text-sm font-medium text-patty-800";

export const inputClass =
  "w-full bg-transparent text-patty-800 outline-none placeholder:text-patty-700/60 disabled:cursor-not-allowed";

export const boxClass = (error, disabled = false) =>
  `rounded-xl border bg-white transition focus-within:ring-2 focus-within:ring-ketchup-500/30 ${
    error ? "border-ketchup-500" : "border-bun-200 focus-within:border-ketchup-500"
  } ${disabled ? "opacity-60" : ""}`;

export const errorClass = "mt-1.5 text-sm text-ketchup-700";

export const primaryButton =
  "rounded-xl bg-ketchup-600 px-6 py-3 font-semibold text-white transition hover:bg-ketchup-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500 disabled:cursor-not-allowed disabled:opacity-60";

export const secondaryButton =
  "rounded-xl border-2 border-bun-200 bg-white px-6 py-3 font-semibold text-patty-800 transition hover:border-ketchup-500 hover:text-ketchup-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500";
