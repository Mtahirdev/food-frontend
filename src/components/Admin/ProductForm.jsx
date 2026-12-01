import { useEffect, useId, useRef, useState } from "react";
import { FiChevronDown, FiImage, FiUpload } from "react-icons/fi";
import Modal from "./Modal";
import AvailabilityField, { DEFAULT_AVAILABILITY, validateAvailability } from "./AvailabilityField";
import { boxClass, errorClass, inputClass, labelClass, primaryButton, secondaryButton } from "./formStyles";

const MAX_IMAGE_MB = 3;

const EMPTY = {
  name: "",
  category: "",
  price: "",
  oldPrice: "",
  description: "",
  image: "",
  popular: false,
  availability: DEFAULT_AVAILABILITY,
};

// Turns a saved product into form values (numbers become strings for the inputs)
const toValues = (item) =>
  item
    ? {
        ...EMPTY,
        ...item,
        price: String(item.price ?? ""),
        oldPrice: item.oldPrice ? String(item.oldPrice) : "",
        image: item.image || "",
        availability: { ...DEFAULT_AVAILABILITY, ...item.availability },
      }
    : EMPTY;

/**
 * Form to add a product, or edit one when `edit` is true.
 *
 * Props:
 *  - open:          show or hide the form
 *  - edit:          true = "Edit product" (filled with initialValues), false = "Add product"
 *  - initialValues: the product being edited (needs its id)
 *  - categories:    [{ id, label }] for the category select
 *  - onClose:       called for Cancel, X, Escape, and after a successful save
 *  - onSubmit:      async function called with the product. Throw an error to show a failure message.
 *                   The product has: id (when editing), name, category, description, price,
 *                   oldPrice, image (preview URL), imageFile (the chosen File, or null), popular, availability.
 *                   Upload imageFile to your server and save the URL you get back.
 */
const ProductForm = ({ open, edit = false, initialValues = null, categories = [], onClose, onSubmit }) => {
  const uid = useId();
  const [values, setValues] = useState(() => toValues(edit ? initialValues : null));
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const objectUrlRef = useRef(null); // preview URL created by this form

  const releaseUrl = () => {
    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    objectUrlRef.current = null;
  };

  // Start fresh (or filled, when editing) every time the form opens
  useEffect(() => {
    if (!open) return undefined;
    setValues(toValues(edit ? initialValues : null));
    setFile(null);
    setErrors({});
    setFailed(false);
    return releaseUrl;
  }, [open, edit, initialValues]);

  const setField = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: "" }));
  };

  const handleFile = (e) => {
    const chosen = e.target.files?.[0];
    if (!chosen) return;

    if (!chosen.type.startsWith("image/")) {
      setErrors((er) => ({ ...er, image: "Choose an image file." }));
      return;
    }
    if (chosen.size > MAX_IMAGE_MB * 1024 * 1024) {
      setErrors((er) => ({ ...er, image: `Image must be under ${MAX_IMAGE_MB} MB.` }));
      return;
    }

    releaseUrl();
    objectUrlRef.current = URL.createObjectURL(chosen);
    setFile(chosen);
    setField("image", objectUrlRef.current);
  };

  const validate = () => {
    const er = {};
    const price = Number(values.price);

    if (values.name.trim().length < 2) er.name = "Enter the product name.";
    if (!values.category) er.category = "Choose a category.";
    if (!(price > 0)) er.price = "Enter a price above 0.";
    if (values.oldPrice && !(Number(values.oldPrice) > price)) er.oldPrice = "Old price must be higher than the price.";
    if (values.description.trim().length < 10) er.description = "Write at least 10 characters.";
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
        category: values.category,
        description: values.description.trim(),
        price: Number(values.price),
        oldPrice: values.oldPrice ? Number(values.oldPrice) : undefined,
        image: values.image,
        imageFile: file,
        popular: values.popular,
        availability: values.availability,
      });
      objectUrlRef.current = null; // the saved product now uses the preview URL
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
      title={edit ? "Edit product" : "Add product"}
      description={edit ? "Change the details below and save." : "Fill in the details of the new menu item."}
    >
      <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
        <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
          {/* Name and category */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={id("name")} className={labelClass}>
                Product name
              </label>
              <div className={`px-3 ${boxClass(errors.name)}`}>
                <input
                  id={id("name")}
                  value={values.name}
                  onChange={(e) => setField("name", e.target.value)}
                  placeholder="Double Smash Burger"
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
              <label htmlFor={id("category")} className={labelClass}>
                Category
              </label>
              <div className={`relative ${boxClass(errors.category)}`}>
                <select
                  id={id("category")}
                  value={values.category}
                  onChange={(e) => setField("category", e.target.value)}
                  aria-invalid={errors.category ? "true" : "false"}
                  aria-describedby={errors.category ? id("category-error") : undefined}
                  className={`${inputClass} appearance-none px-3 py-3 pr-10`}
                >
                  <option value="">Select category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <FiChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-lg text-patty-700"
                />
              </div>
              {errors.category && (
                <p id={id("category-error")} role="alert" className={errorClass}>
                  {errors.category}
                </p>
              )}
            </div>
          </div>

          {/* Prices */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={id("price")} className={labelClass}>
                Price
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
                  placeholder="1190"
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
                Old price <span className="font-normal text-patty-700">(optional)</span>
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
                  placeholder="1390"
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
                  Shows a discount badge on the menu.
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor={id("description")} className={labelClass}>
              Description
            </label>
            <div className={boxClass(errors.description)}>
              <textarea
                id={id("description")}
                rows={3}
                maxLength={120}
                value={values.description}
                onChange={(e) => setField("description", e.target.value)}
                placeholder="Two smashed beef patties, cheddar, pickles and house sauce."
                aria-invalid={errors.description ? "true" : "false"}
                aria-describedby={errors.description ? id("description-error") : undefined}
                className={`${inputClass} resize-y p-3`}
              />
            </div>
            <div className="flex items-start justify-between gap-3">
              <div>
                {errors.description && (
                  <p id={id("description-error")} role="alert" className={errorClass}>
                    {errors.description}
                  </p>
                )}
              </div>
              <p className="mt-1.5 shrink-0 text-sm text-patty-700">{values.description.length}/120</p>
            </div>
          </div>

          {/* Image */}
          <div>
            <span className={labelClass}>Image</span>
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-bun-200 bg-bun-200 text-3xl text-bun-500">
                {values.image ? (
                  <img src={values.image} alt="Product preview" className="h-full w-full object-cover" />
                ) : (
                  <FiImage aria-hidden="true" />
                )}
              </div>

              <div className="min-w-0">
                <input id={id("file")} type="file" accept="image/*" onChange={handleFile} className="peer sr-only" />
                <label
                  htmlFor={id("file")}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-bun-200 px-4 py-2 text-sm font-semibold text-patty-800 transition hover:border-ketchup-500 hover:text-ketchup-600 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ketchup-500"
                >
                  <FiUpload aria-hidden="true" />
                  {values.image ? "Change image" : "Upload image"}
                </label>
                {errors.image ? (
                  <p role="alert" className={errorClass}>
                    {errors.image}
                  </p>
                ) : (
                  <p className="mt-1.5 text-sm text-patty-700">PNG, JPG or WebP, up to {MAX_IMAGE_MB} MB.</p>
                )}
              </div>
            </div>
          </div>

          {/* Popular */}
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-bun-200 p-4">
            <input
              type="checkbox"
              checked={values.popular}
              onChange={(e) => setField("popular", e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-ketchup-600"
            />
            <span>
              <span className="block font-semibold text-patty-800">Popular</span>
              <span className="block text-sm text-patty-700">Show this product in the Popular items section.</span>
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
              We could not save the product. Please try again.
            </p>
          )}
        </div>

        <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-bun-200 bg-white p-4 sm:flex-row sm:justify-end sm:p-5">
          <button type="button" onClick={onClose} className={secondaryButton}>
            Cancel
          </button>
          <button type="submit" disabled={loading} className={primaryButton}>
            {loading ? "Saving..." : edit ? "Save changes" : "Add product"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ProductForm;
