import { useState } from "react";
import { FiUser, FiMail, FiPhone, FiLock } from "react-icons/fi";
import AuthLayout, { Field } from "./AuthLayout";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9\s-]{10,15}$/;

let Signup = ({ onSubmit }) => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: "" }));
  };

  const validate = () => {
    const er = {};
    if (form.username.trim().length < 3)
      er.username = "Username must be at least 3 characters.";
    if (!EMAIL_RE.test(form.email)) er.email = "Enter a valid email address.";
    if (!PHONE_RE.test(form.phone.trim()))
      er.phone = "Enter a valid phone number, like +92 300 1234567.";
    if (form.password.length < 8)
      er.password = "Password must be at least 8 characters.";
    return er;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;

    setLoading(true);
    try {
      // Replace with your API call
      await (onSubmit
        ? onSubmit(form)
        : Promise.resolve(console.log("Signup:", form)));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      heading="Join in and order faster."
      text="Save your address and favorites for one-tap checkout."
    >
      <h1 className="text-2xl font-bold text-patty-800">Create your account</h1>
      <p className="mt-1 text-patty-700">It takes less than a minute.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <Field
          label="Username"
          name="username"
          icon={FiUser}
          value={form.username}
          onChange={handleChange}
          error={errors.username}
          placeholder="Choose a username"
          autoComplete="username"
        />

        <Field
          label="Email"
          name="email"
          type="email"
          icon={FiMail}
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="you@example.com"
          autoComplete="email"
        />

        <Field
          label="Phone number"
          name="phone"
          type="tel"
          inputMode="tel"
          icon={FiPhone}
          value={form.phone}
          onChange={handleChange}
          error={errors.phone}
          placeholder="+92 300 1234567"
          autoComplete="tel"
        />

        <Field
          label="Password"
          name="password"
          type="password"
          icon={FiLock}
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          hint="At least 8 characters."
          placeholder="Create a password"
          autoComplete="new-password"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-ketchup-600 py-3 font-semibold text-white transition hover:bg-ketchup-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-patty-700">
        Already have an account?{" "}
        <a
          href="/login"
          className="font-semibold text-ketchup-600 hover:text-ketchup-700 hover:underline"
        >
          Log in
        </a>
      </p>
    </AuthLayout>
  );
};

export default Signup;
