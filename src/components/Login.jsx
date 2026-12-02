import { useState } from "react";
import { FiMail, FiLock } from "react-icons/fi";
import AuthLayout, { Field } from "./AuthLayout";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let Login = ({ onSubmit }) => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: "" }));
  };

  const validate = () => {
    const er = {};
    if (!EMAIL_RE.test(form.email)) er.email = "Enter a valid email address.";
    if (!form.password) er.password = "Enter your password.";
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
        : Promise.resolve(console.log("Login:", form)));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      heading="Welcome back. Your order is waiting."
      text="Log in to reorder your favorites and track deliveries."
    >
      <h1 className="text-2xl font-bold text-patty-800">Log in</h1>
      <p className="mt-1 text-patty-700">Use your email and password.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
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
          label="Password"
          name="password"
          type="password"
          icon={FiLock}
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          placeholder="Your password"
          autoComplete="current-password"
        />

        <div className="text-right">
          {/* Use <Link to="/forgot-password"> if you use React Router */}
          <a
            href="/forgot-password"
            className="text-sm font-medium text-ketchup-600 hover:text-ketchup-700 hover:underline"
          >
            Forgot password?
          </a>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-ketchup-600 py-3 font-semibold text-white transition hover:bg-ketchup-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>

      {/* <p className="mt-6 text-center text-sm text-patty-700">
        New here?{" "}
        <a
          href="/signup"
          className="font-semibold text-ketchup-600 hover:text-ketchup-700 hover:underline"
        >
          Create an account
        </a>
      </p> */}
    </AuthLayout>
  );
};

export default Login;
