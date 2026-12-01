import { Link } from "react-router-dom";
import { FiShoppingBag, FiArrowRight } from "react-icons/fi";

const CURRENCY = "Rs.";
const formatPrice = (n) => `${CURRENCY} ${n.toLocaleString("en-US")}`;

/**
 * Fixed bottom cart card. It only shows the values you pass in; the counter logic stays yours.
 * It is hidden while count is 0 and slides in when the first product is added.
 *
 * Props:
 *  - count:    number of products in the cart
 *  - total:    total price (number)
 *  - items:    optional list of { id, name, image } used for the small product pictures (first 3 are shown)
 *  - cartHref: where "View cart" goes (default "/cart")
 *
 * Stacking: z-40, so it sits under the main navbar and mobile menu (z-50) and under the checkout (z-100).
 */
const CartBar = ({
  count = 0,
  total = 0,
  items = [],
  cartHref = "/cart",
  id,
}) => {
  if (count <= 0) return null;

  const preview = items.slice(0, 3);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6">
      <section
        role="region"
        aria-label="Cart summary"
        className="pointer-events-auto mx-auto flex max-w-3xl items-center gap-3 rounded-2xl border border-patty-800 bg-patty-900 p-3 text-bun-100 shadow-2xl transition duration-300 starting:translate-y-6 starting:opacity-0 sm:gap-4 sm:p-4"
      >
        {/* Bag icon with count */}
        <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mustard-400 text-xl text-patty-800">
          <FiShoppingBag aria-hidden="true" />
          <span
            aria-hidden="true"
            className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-ketchup-600 px-1 text-xs font-bold text-white"
          >
            {count}
          </span>
        </span>

        {/* Product pictures (tablet and up) */}
        {preview.length > 0 && (
          <ul aria-hidden="true" className="hidden -space-x-3 sm:flex">
            {preview.map((item) => (
              <li key={item.id}>
                {item.image ? (
                  <img
                    src={item.image}
                    alt=""
                    className="h-10 w-10 rounded-full border-2 border-patty-900 bg-bun-200 object-cover"
                  />
                ) : (
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-patty-900 bg-bun-200 text-sm font-bold text-patty-800">
                    {item.name?.[0]}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}

        {/* Count and total */}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm text-bun-200">
            {count} {count === 1 ? "item" : "items"} in cart
          </p>
          <p
            aria-live="polite"
            className="truncate text-lg font-extrabold leading-tight text-white"
          >
            Total {formatPrice(total)}
          </p>
        </div>

        <Link
          to={`/menu/${id}/cart`}
          className="flex shrink-0 items-center gap-2 rounded-xl bg-mustard-400 px-4 py-3 font-semibold text-patty-800 transition hover:bg-mustard-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mustard-400"
        >
          View cart
          <FiArrowRight aria-hidden="true" />
        </Link>
      </section>
    </div>
  );
};

export default CartBar;
