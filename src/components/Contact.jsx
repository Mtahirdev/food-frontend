import { useState } from "react";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiSend,
  FiChevronDown,
  FiCheckCircle,
} from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";

// Change these to your real details.
const PHONE = "+92 300 0000000";
const EMAIL = "hello@fastbite.com";
const ADDRESS = "Your restaurant address, City";
const HOURS = "Every day, 11:00 AM to 12:00 AM";

const DETAILS = [
  { icon: FiPhone, label: "Call us", value: PHONE, href: `tel:${PHONE.replace(/\s/g, "")}` },
  { icon: FiMail, label: "Email us", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: FiMapPin, label: "Visit us", value: ADDRESS },
  { icon: FiClock, label: "Opening hours", value: HOURS },
];

const SOCIALS = [
  { label: "Facebook", href: "https://facebook.com", icon: FaFacebookF },
  { label: "Instagram", href: "https://instagram.com", icon: FaInstagram },
  { label: "TikTok", href: "https://tiktok.com", icon: FaTiktok },
];

const TOPICS = ["General question", "Order issue", "Feedback", "Bulk or party orders"];

const FIELDS = [
  { name: "name", label: "Full name", type: "text", icon: FiUser, placeholder: "Your name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", icon: FiMail, placeholder: "you@example.com", autoComplete: "email" },
  { name: "phone", label: "Phone (optional)", type: "tel", icon: FiPhone, placeholder: "+92 300 1234567", autoComplete: "tel" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9\s-]{10,15}$/;
const MAX_MESSAGE = 500;
const INITIAL = { name: "", email: "", phone: "", topic: TOPICS[0], message: "" };

/**
 * Contact page: contact details on one side, message form on the other.
 * Stacks on mobile (details first, then the form) and sits side by side on desktop.
 *
 * Props:
 *  - onSubmit: async function called with the form data. Throw an error to show the failure message.
 */
const Contact = ({ onSubmit }) => {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: "" }));
  };

  const validate = () => {
    const er = {};
    if (form.name.trim().length < 2) er.name = "Enter your name.";
    if (!EMAIL_RE.test(form.email)) er.email = "Enter a valid email address.";
    if (form.phone.trim() && !PHONE_RE.test(form.phone.trim())) er.phone = "Enter a valid phone number.";
    if (form.message.trim().length < 10) er.message = "Write at least 10 characters.";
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
      // Replace with your API call
      await (onSubmit ? onSubmit(form) : Promise.resolve(console.log("Contact:", form)));
      setSent(true);
      setForm(INITIAL);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  const boxClass = (error) =>
    `rounded-xl border bg-white transition focus-within:ring-2 focus-within:ring-ketchup-500/30 ${
      error ? "border-ketchup-500" : "border-bun-200 focus-within:border-ketchup-500"
    }`;

  const labelClass = "mb-1.5 block text-sm font-medium text-patty-800";
  const inputClass =
    "w-full bg-transparent text-patty-800 outline-none placeholder:text-patty-700/60";

  const errorText = (name) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} role="alert" className="mt-1.5 text-sm text-ketchup-700">
        {errors[name]}
      </p>
    ) : null;

  return (
    <main className="bg-bun-100 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="mb-8 max-w-2xl sm:mb-10">
          <h1 className="text-3xl font-bold text-patty-800 sm:text-4xl">Contact us</h1>
          <p className="mt-2 text-patty-700">
            Questions about an order, feedback or a party booking? Send us a message or reach us directly.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-5 lg:gap-8">
          {/* Details */}
          <aside
            aria-label="Contact details"
            className="rounded-2xl bg-patty-900 p-6 text-bun-200 sm:p-8 lg:col-span-2"
          >
            <h2 className="text-xl font-bold text-white">Get in touch</h2>

            <ul className="mt-6 space-y-5">
              {DETAILS.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-patty-800 text-lg text-mustard-400">
                    <Icon aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm text-bun-200/80">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="break-words font-medium text-white transition hover:text-mustard-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mustard-400"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="font-medium text-white">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-patty-800 pt-6">
              <p className="text-sm text-bun-200/80">Follow us</p>
              <ul className="mt-3 flex gap-3">
                {SOCIALS.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-patty-800 text-white transition hover:bg-ketchup-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mustard-400"
                    >
                      <Icon aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Form */}
          <section
            aria-labelledby="contact-form-heading"
            className="rounded-2xl border border-bun-200 bg-white p-6 sm:p-8 lg:col-span-3"
          >
            {sent ? (
              <div role="status" className="flex flex-col items-center py-10 text-center">
                <FiCheckCircle aria-hidden="true" className="text-5xl text-lettuce-600" />
                <h2 id="contact-form-heading" className="mt-4 text-2xl font-bold text-patty-800">
                  Message sent
                </h2>
                <p className="mt-2 max-w-sm text-patty-700">
                  Thanks for reaching out. We will reply to the email you gave us.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 rounded-xl border border-bun-200 px-5 py-2.5 font-semibold text-patty-800 transition hover:border-ketchup-500 hover:text-ketchup-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h2 id="contact-form-heading" className="text-xl font-bold text-patty-800">
                  Send us a message
                </h2>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {FIELDS.map(({ name, label, type, icon: Icon, placeholder, autoComplete }) => (
                      <div key={name}>
                        <label htmlFor={`contact-${name}`} className={labelClass}>
                          {label}
                        </label>
                        <div className={`flex items-center gap-2 px-3 ${boxClass(errors[name])}`}>
                          <Icon aria-hidden="true" className="shrink-0 text-lg text-bun-500" />
                          <input
                            id={`contact-${name}`}
                            name={name}
                            type={type}
                            value={form[name]}
                            onChange={handleChange}
                            placeholder={placeholder}
                            autoComplete={autoComplete}
                            aria-invalid={errors[name] ? "true" : "false"}
                            aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
                            className={`${inputClass} py-3`}
                          />
                        </div>
                        {errorText(name)}
                      </div>
                    ))}

                    <div>
                      <label htmlFor="contact-topic" className={labelClass}>
                        Topic
                      </label>
                      <div className={`relative ${boxClass(false)}`}>
                        <select
                          id="contact-topic"
                          name="topic"
                          value={form.topic}
                          onChange={handleChange}
                          className={`${inputClass} appearance-none px-3 py-3 pr-10`}
                        >
                          {TOPICS.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                        <FiChevronDown
                          aria-hidden="true"
                          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-lg text-patty-700"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className={labelClass}>
                      Message
                    </label>
                    <div className={boxClass(errors.message)}>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        maxLength={MAX_MESSAGE}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="How can we help?"
                        aria-invalid={errors.message ? "true" : "false"}
                        aria-describedby={errors.message ? "contact-message-error" : undefined}
                        className={`${inputClass} resize-y p-3`}
                      />
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <div>{errorText("message")}</div>
                      <p className="mt-1.5 shrink-0 text-sm text-patty-700">
                        {form.message.length}/{MAX_MESSAGE}
                      </p>
                    </div>
                  </div>

                  {failed && (
                    <p role="alert" className="rounded-xl bg-ketchup-50 p-3 text-sm text-ketchup-800">
                      We could not send your message. Please try again, or call us on {PHONE}.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-ketchup-600 py-3 font-semibold text-white transition hover:bg-ketchup-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-8"
                  >
                    <FiSend aria-hidden="true" />
                    {loading ? "Sending..." : "Send message"}
                  </button>
                </form>
              </>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default Contact;
