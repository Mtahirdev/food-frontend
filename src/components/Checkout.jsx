import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  FiX,
  FiCrosshair,
  FiChevronDown,
  FiCheckCircle,
  FiPhone,
} from "react-icons/fi";
import { FaMoneyBillWave } from "react-icons/fa";
import { onPlaceOrder } from "../server/server.js";
import { useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";

const CURRENCY = "Rs.";
const CONTACT_PHONE = "+92 300 0000000"; // shown in the "order placed" popup, change to your number
const MAX_MATCH_KM = 40; // how close "use current location" must be to a city to pick it

// Cities and their popular areas. Add or edit freely: the Area select follows the chosen city.
const CITIES = [
  {
    id: "lahore",
    name: "Lahore",
    lat: 31.5204,
    lng: 74.3587,
    areas: [
      "Gulberg",
      "DHA",
      "Johar Town",
      "Model Town",
      "Bahria Town",
      "Mall Road",
    ],
  },
  {
    id: "karachi",
    name: "Karachi",
    lat: 24.8607,
    lng: 67.0011,
    areas: [
      "Clifton",
      "DHA",
      "Gulshan-e-Iqbal",
      "Saddar",
      "North Nazimabad",
      "Bahadurabad",
    ],
  },
  {
    id: "islamabad",
    name: "Islamabad",
    lat: 33.6844,
    lng: 73.0479,
    areas: ["F-7", "F-10", "G-11", "E-11", "Blue Area", "Bahria Town"],
  },
  {
    id: "rawalpindi",
    name: "Rawalpindi",
    lat: 33.5651,
    lng: 73.0169,
    areas: [
      "Saddar",
      "Bahria Town",
      "Satellite Town",
      "Chaklala",
      "Commercial Market",
    ],
  },
  {
    id: "faisalabad",
    name: "Faisalabad",
    lat: 31.4504,
    lng: 73.135,
    areas: [
      "D Ground",
      "People's Colony",
      "Jinnah Colony",
      "Susan Road",
      "Madina Town",
      "Canal Road",
    ],
  },
];

// Payment options. To add another method later, just add one more object here:
// the list is a grid with a gap, so every option keeps the same size and spacing.
const PAYMENT_METHODS = [
  {
    id: "cod",
    label: "Cash on delivery",
    text: "Pay with cash when your order arrives.",
    icon: FaMoneyBillWave,
  },
];

const formatPrice = (n) => `${CURRENCY} ${n.toLocaleString("en-US")}`;

// Straight-line distance between two coordinates in km (haversine)
const distanceKm = (lat1, lng1, lat2, lng2) => {
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const nearestCity = (lat, lng) => {
  const ranked = CITIES.map((c) => ({
    city: c,
    km: distanceKm(lat, lng, c.lat, c.lng),
  })).sort((a, b) => a.km - b.km);
  return ranked[0].km <= MAX_MATCH_KM ? ranked[0].city : null;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), select:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Checkout card that opens over the page (use it on top of the cart).
 *
 * Stacking: the overlay is rendered into document.body with a portal and uses z-100,
 * which is above the navbar (z-50) and the menu category bar (z-40).
 *
 * Props:
 *  - open:         true to show the checkout
 *  - onClose:      called when the user closes it (X, backdrop click, Escape, Done)
 *  - total:        order total (number) shown on the Place order button
 *  - onPlaceOrder: async function called with { city, area, coords, paymentMethod }.
 *                  Throw an error to show the failure message. It may return { orderId },
 *                  which is then shown in the "order placed" popup.
 *  - contactPhone: number customers should call for order details (shown after the order is placed)
 */
const Checkout = ({
  open,
  onClose,
  total = 0,
  contactPhone = CONTACT_PHONE,
}) => {
  const dialogRef = useRef(null);

  const [city, setCity] = useState("");
  const [area, setArea] = useState("");
  const [coords, setCoords] = useState(null);
  const [geo, setGeo] = useState({ status: "idle", message: "" });
  const [payment, setPayment] = useState(PAYMENT_METHODS[0].id);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const selectedCity = CITIES.find((c) => c.id === city);

  // Lock page scroll and move focus into the card while it is open
  useEffect(() => {
    if (!open) return undefined;
    const previousFocus = document.activeElement;
    console.log(previousFocus);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [open]);

  // Escape closes, Tab stays inside the card
  useEffect(() => {
    if (!open) return undefined;

    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose?.();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;

      const items = dialogRef.current.querySelectorAll(FOCUSABLE);
      console.log(items);

      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (
        e.shiftKey &&
        (document.activeElement === first ||
          document.activeElement === dialogRef.current)
      ) {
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

  // Start fresh after an order is finished and the card closes
  useEffect(() => {
    if (!open && placed) {
      setPlaced(false);
      setOrderId(null);
      setCity("");
      setArea("");
      setCoords(null);
      setGeo({ status: "idle", message: "" });
      setErrors({});
    }
  }, [open, placed]);

  const detectLocation = () => {
    if (!navigator.geolocation) {
      setGeo({
        status: "error",
        message:
          "Your browser can't share your location. Choose your city below.",
      });
      return;
    }

    setGeo({ status: "loading", message: "" });
    navigator.geolocation.getCurrentPosition(
      ({ coords: c }) => {
        setCoords({ latitude: c.latitude, longitude: c.longitude });
        const match = nearestCity(c.latitude, c.longitude);

        if (match) {
          setCity(match.id);
          setArea("");
          setErrors((er) => ({ ...er, city: "" }));
          setGeo({
            status: "done",
            message: `Location found. We selected ${match.name}. Now choose your area.`,
          });
        } else {
          setGeo({
            status: "done",
            message:
              "Location saved, but it is not near our listed cities. Choose your city below.",
          });
        }
      },
      () =>
        setGeo({
          status: "error",
          message:
            "We couldn't get your location. Allow location access, or choose your city below.",
        }),
      { timeout: 10000 },
    );
  };

  const handleCityChange = (e) => {
    setCity(e.target.value);
    setArea(""); // areas belong to a city, so reset when the city changes
    setErrors((er) => ({ ...er, city: "", area: "" }));
  };

  let { fetchcartarr } = useSelector((state) => state.cartstore);

  const handlePlaceOrder = async () => {
    const er = {};
    if (!city) er.city = "Select your city.";
    if (!area) er.area = "Select your area.";
    setErrors(er);
    if (Object.keys(er).length) return;

    setLoading(true);
    setFailed(false);
    try {
      const result = await onPlaceOrder?.({
        city: selectedCity.name,
        area,
        coords,
        paymentMethod: payment,
        fetchcartarr,
      });
      setOrderId(result?.orderId ?? null);
      setPlaced(true);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  if (!open || typeof document === "undefined") return null;

  const selectBox = (error, disabled) =>
    `relative rounded-xl border bg-white transition focus-within:ring-2 focus-within:ring-ketchup-500/30 ${
      error
        ? "border-ketchup-500"
        : "border-bun-200 focus-within:border-ketchup-500"
    } ${disabled ? "opacity-60" : ""}`;

  const labelClass = "mb-1.5 block text-sm font-medium text-patty-800";
  const selectClass =
    "w-full appearance-none bg-transparent px-3 py-3 pr-10 text-patty-800 outline-none disabled:cursor-not-allowed";

  return createPortal(
    <div
      className={`fixed inset-0 z-100 flex justify-center ${
        placed ? "items-center p-4" : "items-end sm:items-center sm:p-4"
      }`}
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-patty-900/60 backdrop-blur-sm"
      />

      {/* Card: bottom sheet on mobile and centered card from sm up. After ordering it becomes a centered popup. */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-heading"
        tabIndex={-1}
        className={`relative flex max-h-[92dvh] w-full flex-col overflow-hidden bg-white shadow-2xl outline-none ${
          placed
            ? "max-w-md rounded-2xl"
            : "rounded-t-3xl sm:max-w-lg sm:rounded-2xl"
        }`}
      >
        {placed ? (
          <div
            role="status"
            className="overflow-y-auto px-5 py-8 text-center sm:px-8 sm:py-10"
          >
            <FiCheckCircle
              aria-hidden="true"
              className="mx-auto text-6xl text-lettuce-600"
            />
            <h2
              id="checkout-heading"
              className="mt-4 text-2xl font-bold text-patty-800"
            >
              Your order is placed
            </h2>
            {orderId && (
              <p className="mt-1 text-sm font-medium text-patty-700">
                Order #{orderId}
              </p>
            )}
            <p className="mx-auto mt-3 max-w-sm text-patty-700">
              Thank you! We will deliver to {area}, {selectedCity?.name}. Please
              keep {formatPrice(total)} in cash ready.
            </p>

            <div className="mt-6 rounded-xl border border-mustard-200 bg-mustard-50 p-4">
              <p className="text-sm text-patty-700">
                For order details, contact us on
              </p>
              <a
                href={`tel:${contactPhone.replace(/\s/g, "")}`}
                className="mt-1 inline-flex flex-wrap items-center justify-center gap-2 text-xl font-bold text-ketchup-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500"
              >
                <FiPhone aria-hidden="true" />
                {contactPhone}
              </a>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-xl bg-ketchup-600 py-3 font-semibold text-white transition hover:bg-ketchup-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            {/* Heading */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-bun-200 p-5 sm:p-6">
              <div>
                <h2
                  id="checkout-heading"
                  className="text-2xl font-bold text-patty-800"
                >
                  Delivery details
                </h2>
                <p className="mt-1 text-patty-700">
                  Tell us where to deliver your order and how you would like to
                  pay.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close checkout"
                className="-mr-2 -mt-1 shrink-0 rounded-full p-2 text-xl text-patty-800 transition hover:bg-bun-200 focus-visible:outline-2 focus-visible:outline-ketchup-500"
              >
                <FiX />
              </button>
            </div>

            {/* Form */}
            <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
              <div>
                <button
                  type="button"
                  onClick={detectLocation}
                  disabled={geo.status === "loading"}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-ketchup-600 py-3 font-semibold text-ketchup-600 transition hover:bg-ketchup-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <FiCrosshair aria-hidden="true" className="text-lg" />
                  {geo.status === "loading"
                    ? "Finding your location..."
                    : "Use current location"}
                </button>

                <p
                  role="status"
                  className={`mt-2 text-sm ${geo.status === "error" ? "text-ketchup-700" : "text-lettuce-600"}`}
                >
                  {geo.message}
                </p>
              </div>

              <div>
                <label htmlFor="checkout-city" className={labelClass}>
                  City
                </label>
                <div className={selectBox(errors.city, false)}>
                  <select
                    id="checkout-city"
                    value={city}
                    onChange={handleCityChange}
                    aria-invalid={errors.city ? "true" : "false"}
                    aria-describedby={
                      errors.city ? "checkout-city-error" : undefined
                    }
                    className={selectClass}
                  >
                    <option value="">Select city</option>
                    {CITIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <FiChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-lg text-patty-700"
                  />
                </div>
                {errors.city && (
                  <p
                    id="checkout-city-error"
                    role="alert"
                    className="mt-1.5 text-sm text-ketchup-700"
                  >
                    {errors.city}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-area" className={labelClass}>
                  Location
                </label>
                <div className={selectBox(errors.area, !city)}>
                  <select
                    id="checkout-area"
                    value={area}
                    onChange={(e) => {
                      setArea(e.target.value);
                      setErrors((er) => ({ ...er, area: "" }));
                    }}
                    disabled={!city}
                    aria-invalid={errors.area ? "true" : "false"}
                    aria-describedby={
                      errors.area ? "checkout-area-error" : "checkout-area-hint"
                    }
                    className={selectClass}
                  >
                    <option value="">
                      {city ? "Select area" : "Select a city first"}
                    </option>
                    {selectedCity?.areas.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                  <FiChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-lg text-patty-700"
                  />
                </div>
                {errors.area ? (
                  <p
                    id="checkout-area-error"
                    role="alert"
                    className="mt-1.5 text-sm text-ketchup-700"
                  >
                    {errors.area}
                  </p>
                ) : (
                  <p
                    id="checkout-area-hint"
                    className="mt-1.5 text-sm text-patty-700"
                  >
                    {selectedCity
                      ? `Popular areas in ${selectedCity.name}`
                      : "Choose a city to see its popular areas."}
                  </p>
                )}
              </div>

              {/* Payment: each option is a div, so more methods can be added without breaking the layout */}
              <div>
                <p id="payment-label" className={labelClass}>
                  Payment method
                </p>
                <div
                  role="radiogroup"
                  aria-labelledby="payment-label"
                  className="grid gap-3"
                >
                  {PAYMENT_METHODS.map(({ id, label, text, icon: Icon }) => {
                    const selected = payment === id;

                    return (
                      <div
                        key={id}
                        role="radio"
                        aria-checked={selected}
                        tabIndex={0}
                        onClick={() => setPayment(id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setPayment(id);
                          }
                        }}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-4 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500 ${
                          selected
                            ? "border-ketchup-600 bg-ketchup-50"
                            : "border-bun-200 bg-white hover:border-ketchup-300"
                        }`}
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mustard-100 text-xl text-mustard-700">
                          <Icon aria-hidden="true" />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold text-patty-800">
                            {label}
                          </span>
                          <span className="block text-sm text-patty-700">
                            {text}
                          </span>
                        </span>

                        <span
                          aria-hidden="true"
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                            selected ? "border-ketchup-600" : "border-bun-500"
                          }`}
                        >
                          {selected && (
                            <span className="h-2.5 w-2.5 rounded-full bg-ketchup-600" />
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {failed && (
                <p
                  role="alert"
                  className="rounded-xl bg-ketchup-50 p-3 text-sm text-ketchup-800"
                >
                  We could not place your order. Please try again.
                </p>
              )}
            </div>

            {/* Footer: stays visible while the form scrolls */}
            <div className="flex shrink-0 items-center gap-4 border-t border-bun-200 bg-white p-4 sm:p-5">
              <div>
                <p className="text-sm text-patty-700">Total</p>
                <p className="text-xl font-extrabold text-patty-800">
                  {formatPrice(total)}
                </p>
              </div>
              <button
                type="button"
                onClick={handlePlaceOrder}
                disabled={loading}
                className="flex-1 rounded-xl bg-ketchup-600 py-3.5 font-semibold text-white transition hover:bg-ketchup-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Placing order..." : "Place order"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
};

export default Checkout;
