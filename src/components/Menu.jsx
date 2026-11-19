import { useEffect, useState } from "react";
import { FiShoppingCart } from "react-icons/fi";
import products from "../app/products.js";
import {
  FaHamburger,
  FaPizzaSlice,
  FaDrumstickBite,
  FaIceCream,
} from "react-icons/fa";
import { GiFrenchFries, GiSodaCan, GiTacos, GiNoodles } from "react-icons/gi";
import { DeleteCartItem, setCartItem } from "../store/feature/Cartsetup.js";
import { useDispatch, useSelector } from "react-redux";

const CURRENCY = "Rs.";

// Each category is one section on the page. `id` is used for the section id and the navbar link.

const CATEGORIES = [
  {
    id: "burgers",
    label: "Burgers",
    icon: FaHamburger,
    text: "Juicy patties, toasted buns and house sauces.",
  },
  {
    id: "pizza",
    label: "Pizza",
    icon: FaPizzaSlice,
    text: "Hand-stretched crust, baked hot and topped generously.",
  },
  {
    id: "chicken",
    label: "Chicken",
    icon: FaDrumstickBite,
    text: "Crispy, golden and seasoned our way.",
  },
  {
    id: "wraps",
    label: "Wraps",
    icon: GiTacos,
    text: "Soft wraps rolled with crispy or grilled fillings.",
  },
  {
    id: "pasta",
    label: "Pasta",
    icon: GiNoodles,
    text: "Creamy or spicy, tossed fresh and served hot.",
  },
  {
    id: "fries",
    label: "Fries & Sides",
    icon: GiFrenchFries,
    text: "The perfect add-on to any order.",
  },
  {
    id: "drinks",
    label: "Drinks",
    icon: GiSodaCan,
    text: "Cold drinks, shakes and fresh favorites.",
  },
  {
    id: "desserts",
    label: "Desserts",
    icon: FaIceCream,
    text: "Something sweet to finish.",
  },
];

const formatPrice = (n) => `${CURRENCY} ${n.toLocaleString("en-US")}`;

/**
 * Menu page.
 * 1) Sticky category navbar. Each link jumps to the section with the same id.
 * 2) One section per category (id="burgers", id="pizza", ...), each with its own products.
 * The navbar highlights the section you are currently reading.
 *
 * Props:
 *  - onAddToCart: called with the product when Add is clicked
 */
const Menu = ({ onAddToCart }) => {
  const [active, setActive] = useState(CATEGORIES[0].id);
  let { cartarr } = useSelector((state) => state.cartstore);
  let dispatch = useDispatch();
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  // Jump to a section if the page is opened with a hash, like /menu#pizza
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (CATEGORIES.some((c) => c.id === id)) {
      scrollToSection(id);
      setActive(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Highlight the navbar link of the section currently on screen
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );

    CATEGORIES.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Keep the active link visible inside the horizontally scrolling navbar
  useEffect(() => {
    document.getElementById(`menu-tab-${active}`)?.scrollIntoView({
      inline: "center",
      block: "nearest",
      behavior: reduceMotion ? "auto" : "smooth",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return (
    <main className="bg-bun-100">
      {/* Page heading */}
      <header className="mx-auto max-w-7xl px-4 pb-6 pt-10 sm:px-6">
        <h1 className="text-3xl font-bold text-patty-800 sm:text-4xl">
          Our menu
        </h1>
        <p className="mt-2 max-w-xl text-patty-700">
          Pick a category to jump straight to it, or scroll to see everything we
          make.
        </p>
      </header>

      {/* Category navbar: sticks under the main navbar (h-16) */}
      <nav
        aria-label="Menu categories"
        className="sticky top-16 z-40 border-y border-bun-200 bg-bun-100/95 backdrop-blur"
      >
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 scrollbar-none sm:px-6 md:justify-center [&::-webkit-scrollbar]:hidden">
          {CATEGORIES.map(({ id, label, icon: Icon }) => {
            const isActive = active === id;

            return (
              <li key={id} className="shrink-0">
                <a
                  id={`menu-tab-${id}`}
                  href={`#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    setActive(id);
                    scrollToSection(id);
                    window.history.replaceState(null, "", `#${id}`);
                  }}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500 ${
                    isActive
                      ? "border-ketchup-600 bg-ketchup-600 text-white"
                      : "border-bun-200 bg-white text-patty-800 hover:border-ketchup-500 hover:text-ketchup-600"
                  }`}
                >
                  <Icon aria-hidden="true" className="text-lg" />
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* One section per category */}
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-10 sm:px-6 sm:py-12">
        {CATEGORIES.map(({ id, label, icon: Icon, text }) => {
          const product = products.filter((p) => p.category === id);

          return (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-heading`}
              className="scroll-mt-36"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ketchup-100 text-2xl text-ketchup-700">
                  <Icon aria-hidden="true" />
                </span>
                <div>
                  <h2
                    id={`${id}-heading`}
                    className="text-2xl font-bold text-patty-800"
                  >
                    {label}
                  </h2>
                  <p className="text-sm text-patty-700">{text}</p>
                </div>
              </div>

              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {product.map((p) => {
                  const discount = p.oldPrice
                    ? Math.round((1 - p.price / p.oldPrice) * 100)
                    : 0;
                  let incart = cartarr.includes(p.id);
                  return (
                    <li
                      key={p.id}
                      className="flex flex-col overflow-hidden rounded-2xl border border-bun-200 bg-white transition hover:border-ketchup-500 hover:shadow-lg"
                    >
                      <div className="relative">
                        {p.image ? (
                          <img
                            src={p.image}
                            alt={p.name}
                            loading="lazy"
                            className="aspect-4/3 w-full object-cover"
                          />
                        ) : (
                          <div
                            role="img"
                            aria-label={p.name}
                            className="flex aspect-4/3 w-full items-center justify-center bg-bun-200 text-6xl text-bun-500"
                          >
                            <Icon aria-hidden="true" />
                          </div>
                        )}

                        {p.tag && (
                          <span
                            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${
                              p.tag === "Veg"
                                ? "bg-lettuce-600 text-white"
                                : "bg-mustard-400 text-patty-800"
                            }`}
                          >
                            {p.tag}
                          </span>
                        )}
                        {discount > 0 && (
                          <span className="absolute right-3 top-3 rounded-full bg-ketchup-600 px-3 py-1 text-xs font-bold text-white">
                            -{discount}%
                          </span>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-4">
                        <h3 className="font-semibold leading-snug text-patty-800">
                          {p.name}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-sm text-patty-700">
                          {p.description}
                        </p>

                        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                          <div className="flex flex-col items-start">
                            <span className="rounded-full bg-mustard-400 px-3 py-1 text-sm font-bold text-patty-800">
                              {formatPrice(p.price)}
                            </span>
                            {p.oldPrice && (
                              <span className="mt-1 text-xs text-patty-700 line-through">
                                {formatPrice(p.oldPrice)}
                              </span>
                            )}
                          </div>
                          {incart ? (
                            <button
                              type="button"
                              onClick={() => dispatch(DeleteCartItem(p.id))}
                              aria-label={`Add ${p.name} to cart`}
                              className="flex items-center gap-2 rounded-xl bg-ketchup-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ketchup-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500"
                            >
                              <FiShoppingCart aria-hidden="true" />
                              Remove
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => dispatch(setCartItem(p.id))}
                              aria-label={`Add ${p.name} to cart`}
                              className="flex items-center gap-2 rounded-xl bg-ketchup-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ketchup-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500"
                            >
                              <FiShoppingCart aria-hidden="true" />
                              Add
                            </button>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </main>
  );
};

export default Menu;
