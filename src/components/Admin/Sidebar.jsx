import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiUsers,
  FiTrendingUp,
  FiShoppingBag,
  FiUser,
} from "react-icons/fi";
import { FaHamburger, FaUserTie } from "react-icons/fa";
import { MdRestaurantMenu, MdTableRestaurant } from "react-icons/md";

const BRAND = "FastBite"; // change to your brand name
const DESKTOP_QUERY = "(min-width: 1024px)";

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

// `to` is added after basePath, for example /admin/owner
const LINKS = [
  { label: "Owner", to: "/admin", icon: FaUserTie },
  { label: "Menu", to: "/admin/menu", icon: MdRestaurantMenu },
  { label: "Table", to: "/admin/table", icon: MdTableRestaurant },
  { label: "Staff", to: "/admin/staff", icon: FiUsers },
  { label: "Sales", to: "/admin/sales", icon: FiTrendingUp },
  { label: "Orders", to: "/admin/orders", icon: FiShoppingBag },
  { label: "Login", to: "/login", icon: FiUser },
];

/**
 * Admin sidebar.
 * Desktop (lg and up): always visible on the left and stays in place while the page scrolls.
 * Mobile and tablet: hidden. A top bar with a toggle button opens it as a drawer.
 *
 * Props:
 *  - basePath: where the admin routes live (default "/admin"), so Owner goes to /admin/owner
 *
 * Layout example: <div className="lg:flex"> <Sidebar /> <main className="min-w-0 flex-1">...</main> </div>
 * Stacking: top bar z-30, backdrop z-40, drawer z-50.
 */
const Sidebar = ({ basePath = "/admin" }) => {
  const [open, setOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" && window.matchMedia(DESKTOP_QUERY).matches,
  );
  const asideRef = useRef(null);
  const toggleRef = useRef(null);

  // Track the screen size. Going to desktop closes the drawer.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = (e) => {
      setIsDesktop(e.matches);
      if (e.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // A hidden drawer must not be reachable with the Tab key
  useEffect(() => {
    const el = asideRef.current;
    if (!el) return;
    if (!isDesktop && !open) el.setAttribute("inert", "");
    else el.removeAttribute("inert");
  }, [isDesktop, open]);

  // While the drawer is open on mobile: lock page scroll, move focus in, give it back on close
  useEffect(() => {
    if (isDesktop || !open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    asideRef.current?.querySelector("a")?.focus();
    const toggle = toggleRef.current;

    return () => {
      document.body.style.overflow = previousOverflow;
      toggle?.focus();
    };
  }, [open, isDesktop]);

  // Escape closes the drawer, Tab stays inside it
  useEffect(() => {
    if (isDesktop || !open) return undefined;

    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !asideRef.current) return;

      const items = asideRef.current.querySelectorAll(FOCUSABLE);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, isDesktop]);

  const linkClass = ({ isActive }) =>
    `group flex items-center gap-3 rounded-xl px-4 py-3 font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mustard-400 ${
      isActive
        ? "bg-ketchup-600 text-white"
        : "text-bun-200 hover:bg-patty-800 hover:text-white"
    }`;

  return (
    <>
      {/* Mobile and tablet top bar with the toggle button */}
      <div className="sticky top-0 z-30 flex h-16 items-center gap-3 bg-patty-900 px-4 text-white lg:hidden">
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open sidebar"
          aria-expanded={open}
          aria-controls="admin-sidebar"
          className="-ml-2 rounded-full p-2.5 text-2xl transition hover:bg-patty-800 focus-visible:outline-2 focus-visible:outline-mustard-400"
        >
          <FiMenu />
        </button>

        <span className="flex items-center gap-2 font-extrabold tracking-tight">
          <FaHamburger
            aria-hidden="true"
            className="text-xl text-mustard-400"
          />
          {BRAND}
          <span className="rounded-full bg-mustard-400 px-2 py-0.5 text-xs font-bold text-patty-800">
            Admin
          </span>
        </span>
      </div>

      {/* Backdrop (mobile only) */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-patty-900/60 backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Sidebar: drawer on mobile, fixed column on desktop */}
      <aside
        ref={asideRef}
        id="admin-sidebar"
        aria-label="Admin sidebar"
        className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col bg-patty-900 text-bun-200 shadow-2xl transition-transform duration-300 motion-reduce:transition-none lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:w-64 lg:max-w-none lg:shrink-0 lg:translate-x-0 lg:shadow-none ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-patty-800 px-5">
          <span className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-white">
            <FaHamburger
              aria-hidden="true"
              className="text-2xl text-mustard-400"
            />
            {BRAND}
            <span className="rounded-full bg-mustard-400 px-2 py-0.5 text-xs font-bold text-patty-800">
              Admin
            </span>
          </span>

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close sidebar"
            className="-mr-2 rounded-full p-2 text-xl text-bun-200 transition hover:bg-patty-800 hover:text-white focus-visible:outline-2 focus-visible:outline-mustard-400 lg:hidden"
          >
            <FiX />
          </button>
        </div>

        <nav aria-label="Admin pages" className="flex-1 overflow-y-auto p-4">
          <ul className="space-y-1.5">
            {LINKS.map(({ label, to, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={`${to}`}
                  onClick={() => setOpen(false)}
                  className={linkClass}
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        aria-hidden="true"
                        className={`text-xl ${isActive ? "text-white" : "text-mustard-400"}`}
                      />
                      {label}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
