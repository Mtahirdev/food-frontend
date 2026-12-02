import { useEffect, useState } from "react";
import { FiMenu, FiX, FiSearch, FiShoppingCart, FiUser } from "react-icons/fi";
import { FaHamburger } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { FetchCartLocalStroage } from "../store/feature/Cartsetup";

const BRAND = "FastBite"; // change to your brand name

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Deals", href: "/deals" },
  { label: "Contact", href: "/contact" },
];

// let { cartarr } = useSelector((state) => state.cartstore);

/**
 * Desktop: links on the left, logo in the middle, search + cart + login on the right.
 * Mobile: toggle button on the left, logo in the middle, search + cart on the right.
 *
 * Props:
 *  - current:   path of the active page, e.g. "/menu"
 *  - cartCount: number shown on the cart badge
 *  - onSearch:  called with the search text on submit
 */
let Navbar = ({ current = "/", onSearch }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  let dispatch = useDispatch();
  let { cartarr } = useSelector((state) => state.cartstore);
  console.log(cartarr);

  let cartCount = cartarr.length;

  useEffect(() => {
    dispatch(FetchCartLocalStroage());
  }, []);

  // Close the mobile menu and search with the Escape key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch?.(query.trim());
  };

  const linkClass = (href) =>
    `font-medium transition hover:text-ketchup-600 ${
      current === href ? "text-ketchup-600" : "text-patty-800"
    }`;

  const iconBtn =
    "relative rounded-full p-2.5 text-xl text-patty-800 transition hover:bg-bun-200 hover:text-ketchup-600 focus-visible:outline-2 focus-visible:outline-ketchup-500";

  return (
    <header className="sticky top-0 z-50 border-b border-bun-200 bg-bun-100/95 backdrop-blur">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6">
        {/* Left: toggle on mobile, links on desktop */}
        <div className="flex gap-2">
          <a
            href="/"
            className="flex items-center gap-2"
            aria-label={`${BRAND} home`}
          >
            <FaHamburger
              className="text-2xl text-ketchup-600"
              aria-hidden="true"
            />
            <span className="text-xl font-extrabold tracking-tight text-patty-800">
              {BRAND}
            </span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className={`${iconBtn} -ml-2.5 md:hidden`}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        <div className="flex items-center">
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className={linkClass(l.href)}>
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right: search, cart, login */}
        <div className="flex items-center justify-end gap-1">
          <button
            type="button"
            onClick={() => setSearchOpen((o) => !o)}
            aria-label="Search"
            aria-expanded={searchOpen}
            className={iconBtn}
          >
            <FiSearch />
          </button>

          <a
            href="/cart"
            aria-label={`Cart, ${cartCount} items`}
            className={iconBtn}
          >
            <FiShoppingCart />
            {cartCount > 0 && (
              <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-ketchup-500 px-1 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </a>

          {/* <a
            href="/login"
            className="ml-2 hidden items-center gap-1.5 rounded-full px-3 py-2 font-medium text-patty-800 transition hover:bg-bun-200 hover:text-ketchup-600 md:flex"
          >
            <FiUser aria-hidden="true" />
            Login
          </a> */}
        </div>
      </div>

      {/* Search bar */}
      {searchOpen && (
        <form
          onSubmit={handleSearch}
          role="search"
          className="border-t border-bun-200 bg-bun-100 px-4 py-3 sm:px-6"
        >
          <div className="mx-auto flex max-w-2xl items-center gap-2 rounded-xl border border-bun-200 bg-white px-3 focus-within:border-ketchup-500 focus-within:ring-2 focus-within:ring-ketchup-500/30">
            <FiSearch aria-hidden="true" className="text-lg text-bun-500" />
            <input
              autoFocus
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search burgers, pizza, drinks"
              aria-label="Search the menu"
              className="w-full bg-transparent py-2.5 text-patty-800 outline-none placeholder:text-patty-700/60"
            />
          </div>
        </form>
      )}

      {/* Mobile menu */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-bun-200 bg-bun-100 px-4 pb-4 pt-2 md:hidden"
        >
          <ul className="space-y-1">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={current === l.href ? "page" : undefined}
                  className={`block rounded-xl px-3 py-3 text-lg ${linkClass(l.href)} ${
                    current === l.href ? "bg-bun-200" : "hover:bg-bun-200"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="/login"
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-ketchup-600 py-3 font-semibold text-white transition hover:bg-ketchup-700"
          >
            <FiUser aria-hidden="true" />
            Login
          </a>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
