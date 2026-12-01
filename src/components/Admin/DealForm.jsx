import { useEffect, useId, useState } from "react";
import Modal from "./Modal";
import AvailabilityField, { DEFAULT_AVAILABILITY, validateAvailability } from "./AvailabilityField";
import { boxClass, errorClass, inputClass, labelClass, primaryButton, secondaryButton } from "./formStyles";

const EMPTY = {
  name: "",
  serves: "2",
  tag: "",
  itemsText: "",
  price: "",
  oldPrice: "",
  featured: false,
  availability: DEFAULT_AVAILABILITY,
};

// Turns a saved deal into form values. Items become one line each; "Serves 4" becomes 4.
const toValues = (item) =>
  item
    ? {
        ...EMPTY,
        name: item.name || "",
        serves: String(item.serves?.match(/\d+/)?.[0] ?? "2"),
        tag: item.tag || "",
        itemsText: (item.items || []).join("\n"),
        price: String(item.price ?? ""),
        oldPrice: String(item.oldPrice ?? ""),
        featured: Boolean(item.featured),
        availability: { ...DEFAULT_AVAILABILITY, ...item.availability },
      }
    : EMPTY;

/**
 * Form to add a deal, or edit one when `edit` is true.
 *
 * Props:
 *  - open:          show or hide the form
 *  - edit:          true = "Edit deal" (filled with initialValues), false = "Add deal"
 *  - initialValues: the deal being edited (needs its id)
 *  - onClose:       called for Cancel, X, Escape, and after a successful save
 *  - onSubmit:      async function called with the deal. Throw an error to show a failure message.
 *                   The deal has: id (when editing), name, serves ("Serves 4"), tag, items (array of text),
 *                   price, oldPrice, featured, availability.
 */
const DealForm = ({ open, edit = false, initialValues = null, onClose, onSubmit }) => {
  const uid = useId();
  const [values, setValues] = useState(() => toValues(edit ? initialValues : null));
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  // Start fresh (or filled, when editing) every time the form opens
  useEffect(() => {
    if (!open) return;
    setValues(toValues(edit ? initialValues : null));
    setErrors({});
    setFailed(false);
  }, [open, edit, initialValues]);

  const setField = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: "" }));
  };

  const items = values.itemsText
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const validate = () => {
    const er = {};
    const price = Number(values.price);
    const serves = Number(values.serves);

    if (values.name.trim().length < 2) er.name = "Enter the deal name.";
    if (!(serves >= 1 && serves <= 20)) er.serves = "Enter 1 to 20 people.";
    if (items.length === 0) er.itemsText = "Add at least one item, one per line.";
    if (!(price > 0)) er.price = "Enter the deal price above 0.";
    if (!(Number(values.oldPrice) > price)) er.oldPrice = "Regular price must be higher than the deal price.";
    const availabilityError = validateAvailability(values.availability);
    if (availabilityError) er.availability = availabilityError;
    return er;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;

    setLoading(true);
    setFailed(false);
    try {
      await onSubmit?.({
        ...(edit && initialValues ? { id: initialValues.id } : {}),
        name: values.name.trim(),
        serves: `Serves ${Number(values.serves)}`,
        tag: values.tag.trim() || null,
        items,
        price: Number(values.price),
        oldPrice: Number(values.oldPrice),
        featured: values.featured,
        availability: values.availability,
      });
      onClose?.();
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  const id = (name) => `${uid}-${name}`;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={edit ? "Edit deal" : "Add deal"}
      description={edit ? "Change the details below and save." : "Bundle items together at a special price."}
    >
      <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
        <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
          {/* Name, serves, tag */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor={id("name")} className={labelClass}>
                Deal name
              </label>
              <div className={`px-3 ${boxClass(errors.name)}`}>
                <input
                  id={id("name")}
                  value={values.name}
                  onChange={(e) => setField("name", e.target.value)}
                  placeholder="Family Feast"
                  aria-invalid={errors.name ? "true" : "false"}
                  aria-describedby={errors.name ? id("name-error") : undefined}
                  className={`${inputClass} py-3`}
                />
              </div>
              {errors.name && (
                <p id={id("name-error")} role="alert" className={errorClass}>
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor={id("serves")} className={labelClass}>
                Serves (people)
              </label>
              <div className={`px-3 ${boxClass(errors.serves)}`}>
                <input
                  id={id("serves")}
                  type="number"
                  inputMode="numeric"
                  min="1"
                  max="20"
                  value={values.serves}
                  onChange={(e) => setField("serves", e.target.value)}
                  aria-invalid={errors.serves ? "true" : "false"}
                  aria-describedby={errors.serves ? id("serves-error") : undefined}
                  className={`${inputClass} py-3`}
                />
              </div>
              {errors.serves && (
                <p id={id("serves-error")} role="alert" className={errorClass}>
                  {errors.serves}
                </p>
              )}
            </div>

            <div>
              <label htmlFor={id("tag")} className={labelClass}>
                Tag <span className="font-normal text-patty-700">(optional)</span>
              </label>
              <div className={`px-3 ${boxClass(false)}`}>
                <input
                  id={id("tag")}
                  value={values.tag}
                  onChange={(e) => setField("tag", e.target.value)}
                  placeholder="Best value"
                  maxLength={20}
                  className={`${inputClass} py-3`}
                />
              </div>
            </div>
          </div>

          {/* Items */}
          <div>
            <label htmlFor={id("items")} className={labelClass}>
              What is included
            </label>
            <div className={boxClass(errors.itemsText)}>
              <textarea
                id={id("items")}
                rows={5}
                value={values.itemsText}
                onChange={(e) => setField("itemsText", e.target.value)}
                placeholder={"2 Double Smash Burgers\n1 Large Pizza\n1 Large Fries\n4 Soft Drinks"}
                aria-invalid={errors.itemsText ? "true" : "false"}
                aria-describedby={errors.itemsText ? id("items-error") : id("items-hint")}
                className={`${inputClass} resize-y p-3`}
              />
            </div>
            {errors.itemsText ? (
              <p id={id("items-error")} role="alert" className={errorClass}>
                {errors.itemsText}
              </p>
            ) : (
              <p id={id("items-hint")} className="mt-1.5 text-sm text-patty-700">
                Write one item per line. {items.length > 0 && `${items.length} ${items.length === 1 ? "item" : "items"} added.`}
              </p>
            )}
          </div>

          {/* Prices */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={id("price")} className={labelClass}>
                Deal price
              </label>
              <div className={`flex items-center gap-2 px-3 ${boxClass(errors.price)}`}>
                <span aria-hidden="true" className="text-sm font-semibold text-patty-700">
                  Rs.
                </span>
                <input
                  id={id("price")}
                  type="number"
                  inputMode="numeric"
                  min="0"
                  value={values.price}
                  onChange={(e) => setField("price", e.target.value)}
                  placeholder="3990"
                  aria-invalid={errors.price ? "true" : "false"}
                  aria-describedby={errors.price ? id("price-error") : undefined}
                  className={`${inputClass} py-3`}
                />
              </div>
              {errors.price && (
                <p id={id("price-error")} role="alert" className={errorClass}>
                  {errors.price}
                </p>
              )}
            </div>

            <div>
              <label htmlFor={id("oldPrice")} className={labelClass}>
                Regular price
              </label>
              <div className={`flex items-center gap-2 px-3 ${boxClass(errors.oldPrice)}`}>
                <span aria-hidden="true" className="text-sm font-semibold text-patty-700">
                  Rs.
                </span>
                <input
                  id={id("oldPrice")}
                  type="number"
                  inputMode="numeric"
                  min="0"
                  value={values.oldPrice}
                  onChange={(e) => setField("oldPrice", e.target.value)}
                  placeholder="4890"
                  aria-invalid={errors.oldPrice ? "true" : "false"}
                  aria-describedby={errors.oldPrice ? id("oldPrice-error") : id("oldPrice-hint")}
                  className={`${inputClass} py-3`}
                />
              </div>
              {errors.oldPrice ? (
                <p id={id("oldPrice-error")} role="alert" className={errorClass}>
                  {errors.oldPrice}
                </p>
              ) : (
                <p id={id("oldPrice-hint")} className="mt-1.5 text-sm text-patty-700">
                  Price if bought separately. Used for the Save % badge.
                </p>
              )}
            </div>
          </div>

          {/* Featured */}
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-bun-200 p-4">
            <input
              type="checkbox"
              checked={values.featured}
              onChange={(e) => setField("featured", e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-ketchup-600"
            />
            <span>
              <span className="block font-semibold text-patty-800">Featured deal</span>
              <span className="block text-sm text-patty-700">Highlight this deal with the dark card on the home page.</span>
            </span>
          </label>

          {/* Availability */}
          <AvailabilityField
            value={values.availability}
            onChange={(a) => setField("availability", a)}
            error={errors.availability}
          />

          {failed && (
            <p role="alert" className="rounded-xl bg-ketchup-50 p-3 text-sm text-ketchup-800">
              We could not save the deal. Please try again.
            </p>
          )}
        </div>

        <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-bun-200 bg-white p-4 sm:flex-row sm:justify-end sm:p-5">
          <button type="button" onClick={onClose} className={secondaryButton}>
            Cancel
          </button>
          <button type="submit" disabled={loading} className={primaryButton}>
            {loading ? "Saving..." : edit ? "Save changes" : "Add deal"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default DealForm;
