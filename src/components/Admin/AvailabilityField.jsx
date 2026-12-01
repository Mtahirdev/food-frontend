import { useId } from "react";
import { boxClass, inputClass, labelClass, errorClass } from "./formStyles";

export const DEFAULT_AVAILABILITY = { status: "available", from: "", to: "" };

const STATUS_OPTIONS = [
  { id: "available", label: "Available", text: "Customers can order it.", tone: "green" },
  { id: "unavailable", label: "Not available", text: "Sold out or paused for now.", tone: "red" },
];

const to12Hour = (time) => {
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};

/** Returns an error message, or "" when the availability is valid. */
export const validateAvailability = (a) =>
  Boolean(a.from) !== Boolean(a.to) ? "Set both times, or leave both empty." : "";

/** Text for cards: { available, label, time } */
export const availabilityInfo = (a = DEFAULT_AVAILABILITY) => ({
  available: a.status !== "unavailable",
  label: a.status === "unavailable" ? "Not available" : "Available",
  time: a.from && a.to ? `${to12Hour(a.from)} to ${to12Hour(a.to)}` : "",
});

/**
 * Availability section used by the product form and the deal form.
 *
 * Props:
 *  - value:    { status: "available" | "unavailable", from: "HH:MM", to: "HH:MM" }
 *  - onChange: called with the new value
 *  - error:    error message to show under the time fields
 */
const AvailabilityField = ({ value, onChange, error }) => {
  const uid = useId();
  const unavailable = value.status === "unavailable";

  const set = (patch) => onChange({ ...value, ...patch });

  return (
    <fieldset className="rounded-xl border border-bun-200 p-4">
      <legend className="px-2 text-sm font-semibold text-patty-800">Availability</legend>

      <div role="radiogroup" aria-label="Availability status" className="grid gap-3 sm:grid-cols-2">
        {STATUS_OPTIONS.map(({ id, label, text, tone }) => {
          const selected = value.status === id;
          const selectedClass =
            tone === "green" ? "border-lettuce-600 bg-lettuce-500/10" : "border-ketchup-600 bg-ketchup-50";
          const dotClass = tone === "green" ? "border-lettuce-600 bg-lettuce-600" : "border-ketchup-600 bg-ketchup-600";

          return (
            <div
              key={id}
              role="radio"
              aria-checked={selected}
              tabIndex={0}
              onClick={() => set({ status: id })}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  set({ status: id });
                }
              }}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-3 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500 ${
                selected ? selectedClass : "border-bun-200 bg-white hover:border-bun-500"
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                  selected ? dotClass : "border-bun-500"
                }`}
              >
                {selected && <span className="h-2 w-2 rounded-full bg-white" />}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-patty-800">{label}</span>
                <span className="block text-sm text-patty-700">{text}</span>
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-from`} className={labelClass}>
            Available from <span className="font-normal text-patty-700">(optional)</span>
          </label>
          <div className={`px-3 ${boxClass(error, unavailable)}`}>
            <input
              id={`${uid}-from`}
              type="time"
              value={value.from}
              onChange={(e) => set({ from: e.target.value })}
              disabled={unavailable}
              className={`${inputClass} py-3`}
            />
          </div>
        </div>

        <div>
          <label htmlFor={`${uid}-to`} className={labelClass}>
            Available until <span className="font-normal text-patty-700">(optional)</span>
          </label>
          <div className={`px-3 ${boxClass(error, unavailable)}`}>
            <input
              id={`${uid}-to`}
              type="time"
              value={value.to}
              onChange={(e) => set({ to: e.target.value })}
              disabled={unavailable}
              className={`${inputClass} py-3`}
            />
          </div>
        </div>
      </div>

      {error ? (
        <p role="alert" className={errorClass}>
          {error}
        </p>
      ) : (
        <p className="mt-2 text-sm text-patty-700">Leave the times empty if it is available all day.</p>
      )}
    </fieldset>
  );
};

export default AvailabilityField;
