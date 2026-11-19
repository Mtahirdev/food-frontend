import {
  FaDrumstickBite,
  FaHamburger,
  FaIceCream,
  FaPizzaSlice,
  FaStar,
} from "react-icons/fa";
import { GiFrenchFries, GiNoodles, GiSodaCan, GiTacos } from "react-icons/gi";
import { FiShoppingCart } from "react-icons/fi";
import pizza from "../assets/pizza.webp";
import products, { popularProducts } from "../app/products.js";
import { useDispatch, useSelector } from "react-redux";
import { DeleteCartItem, setCartItem } from "../store/feature/Cartsetup.js";

const CURRENCY = "Rs.";

// Category ids match CategoriesStrip: burgers, pizza, fries.
// Add your own photos in the `image` field (burgers and fries show an icon until you do).

const CATEGORY_ICONS = {
  burgers: FaHamburger,
  pizza: FaPizzaSlice,
  chicken: FaDrumstickBite,
  wraps: GiTacos,
  pasta: GiNoodles,
  fries: GiFrenchFries,
  drinks: GiSodaCan,
  desserts: FaIceCream,
};
const formatPrice = (n) => `${CURRENCY} ${n.toLocaleString("en-US")}`;

/**
 * Popular items grid (burgers, pizza, fries).
 *
 * Props:
 *  - category:     "burgers" | "pizza" | "fries" | null (null shows everything)
 *  - onAddToCart:  called with the item when Add to Cart is clicked
 */
const PopularItems = ({ category = null, onAddToCart }) => {
  const items = category
    ? products.filter((i) => i.category === category)
    : popularProducts;

  let { cartarr } = useSelector((state) => state.cartstore);
  let dispatch = useDispatch();

  return (
    <section
      aria-labelledby="popular-heading"
      className="border-t border-bun-200 bg-bun-100 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2
              id="popular-heading"
              className="text-2xl font-bold text-patty-800 sm:text-3xl"
            >
              Popular right now
            </h2>
            <p className="mt-1 text-patty-700">
              Our most ordered burgers, pizzas and fries.
            </p>
          </div>

          <a
            href="/menu"
            className="shrink-0 font-semibold text-ketchup-600 hover:text-ketchup-700 hover:underline"
          >
            View full menu
          </a>
        </div>

        {items.length === 0 ? (
          <p className="rounded-2xl border border-bun-200 bg-white p-8 text-center text-patty-700">
            Nothing here yet. Try another category.
          </p>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => {
              const Icon = CATEGORY_ICONS[item.category];
              const discount = item.oldPrice
                ? Math.round((1 - item.price / item.oldPrice) * 100)
                : 0;
              let incart = cartarr.includes(item.id);
              return (
                <li
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-bun-200 bg-white transition hover:border-ketchup-500 hover:shadow-lg"
                >
                  <div className="relative">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="aspect-4/3 w-full object-cover"
                      />
                    ) : (
                      <div
                        role="img"
                        aria-label={item.name}
                        className="flex aspect-4/3 w-full items-center justify-center bg-bun-200 text-6xl text-bun-500"
                      >
                        <Icon aria-hidden="true" />
                      </div>
                    )}

                    {item.tag && (
                      <span className="absolute left-3 top-3 rounded-full bg-mustard-400 px-3 py-1 text-xs font-bold text-patty-800">
                        {item.tag}
                      </span>
                    )}
                    {discount > 0 && (
                      <span className="absolute right-3 top-3 rounded-full bg-ketchup-600 px-3 py-1 text-xs font-bold text-white">
                        -{discount}%
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg font-semibold leading-snug text-patty-800">
                        {item.name}
                      </h3>
                      <span className="flex shrink-0 items-center gap-1 text-sm font-medium text-patty-800">
                        <FaStar
                          aria-hidden="true"
                          className="text-mustard-500"
                        />
                        <span
                          aria-label={`Rated ${item.rating} out of 5 from ${item.reviews} reviews`}
                        >
                          {item.rating}
                        </span>
                      </span>
                    </div>

                    <p className="mt-1.5 line-clamp-2 text-sm text-patty-700">
                      {item.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                      <div className="flex items-baseline gap-2">
                        <span className="rounded-full bg-mustard-400 px-3 py-1 text-sm font-bold text-patty-800">
                          {formatPrice(item.price)}
                        </span>
                        {item.oldPrice && (
                          <span className="text-sm text-patty-700 line-through">
                            {formatPrice(item.oldPrice)}
                          </span>
                        )}
                      </div>

                      {incart ? (
                        <button
                          type="button"
                          onClick={() => dispatch(DeleteCartItem(item.id))}
                          aria-label={`Add ${item.name} to cart`}
                          className="flex items-center gap-2 rounded-xl bg-ketchup-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-ketchup-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500"
                        >
                          <FiShoppingCart aria-hidden="true" />
                          Remove
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => dispatch(setCartItem(item.id))}
                          aria-label={`Add ${item.name} to cart`}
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
        )}
      </div>
    </section>
  );
};

export default PopularItems;
