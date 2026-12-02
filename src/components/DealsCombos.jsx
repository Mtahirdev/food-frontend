import { FaHamburger, FaPizzaSlice, FaUsers } from "react-icons/fa";
import { GiFrenchFries } from "react-icons/gi";
import { FiCheck, FiShoppingCart } from "react-icons/fi";
import products from "../app/products.js";
import { useDispatch, useSelector } from "react-redux";
import { DeleteCartItem, setCartItem } from "../store/feature/Cartsetup.js";

const CURRENCY = "Rs.";

// Placeholder deals: replace names, items and prices with your real offers.
const DEALS = [
  {
    id: "family-feast",
    name: "Family Feast",
    serves: "Serves 4",
    tag: "Best value",
    featured: true,
    icon: FaUsers,
    items: [
      "2 Double Smash Burgers",
      "1 Large Pizza",
      "1 Large Fries",
      "4 Soft Drinks",
    ],
    price: 3990,
    oldPrice: 4890,
  },
  {
    id: "burger-combo",
    name: "Burger Combo",
    serves: "Serves 1",
    tag: null,
    icon: FaHamburger,
    items: [
      "1 Crispy Chicken Burger",
      "1 Classic Salted Fries",
      "1 Soft Drink",
    ],
    price: 1290,
    oldPrice: 1570,
  },
  {
    id: "pizza-night",
    name: "Pizza Night",
    serves: "Serves 2",
    tag: null,
    icon: FaPizzaSlice,
    items: [
      "1 Medium Pizza of your choice",
      "1 Classic Salted Fries",
      "2 Soft Drinks",
    ],
    price: 1990,
    oldPrice: 2390,
  },
  {
    id: "snack-box",
    name: "Snack Box",
    serves: "Serves 2",
    tag: null,
    icon: GiFrenchFries,
    items: ["1 Loaded Cheese Fries", "1 Peri Peri Fries", "2 Soft Drinks"],
    price: 990,
    oldPrice: 1230,
  },
];

const formatPrice = (n) => `${CURRENCY} ${n.toLocaleString("en-US")}`;

let product = products.filter((ele) => {
  return ele.category == "deal";
});

/**
 * Deals and combos section with 4 cards.
 * The first card is the featured deal (dark card); the rest are light mustard cards.
 *
 * Props:
 *  - onOrder: called with the deal when "Order this deal" is clicked
 */
const DealsCombos = ({ onOrder }) => {
  let dispatch = useDispatch();
  let { cartarr, fetchcartarr } = useSelector((state) => state.cartstore);
  return (
    <section
      aria-labelledby="deals-heading"
      className="border-t border-bun-200 bg-white py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2
              id="deals-heading"
              className="text-2xl font-bold text-patty-800 sm:text-3xl"
            >
              Deals and combos
            </h2>
            <p className="mt-1 text-patty-700">
              Order together and pay less than buying each item.
            </p>
          </div>

          <a
            href="/deals"
            className="shrink-0 font-semibold text-ketchup-600 hover:text-ketchup-700 hover:underline"
          >
            See all deals
          </a>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {product.map((deal) => {
            const Icon = FaUsers;
            const dark = deal.featured;
            const save = Math.round((1 - deal.price / deal.oldPrice) * 100);
            let incart = cartarr.includes(deal.id);

            return (
              <li
                key={deal.id}
                className={`flex flex-col rounded-2xl border p-5 transition hover:shadow-lg ${
                  dark
                    ? "border-patty-900 bg-patty-900 text-bun-100"
                    : "border-mustard-200 bg-mustard-50 text-patty-700 hover:border-mustard-400"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-full text-2xl ${
                      dark
                        ? "bg-mustard-400 text-patty-800"
                        : "bg-white text-ketchup-600"
                    }`}
                  >
                    <Icon aria-hidden="true" />
                  </span>

                  <span className="rounded-full bg-ketchup-600 px-3 py-1 text-xs font-bold text-white">
                    Save {save}%
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <h3
                    className={`text-xl font-bold ${dark ? "text-white" : "text-patty-800"}`}
                  >
                    {deal.name}
                  </h3>
                </div>

                <p
                  className={`mt-0.5 text-sm ${dark ? "text-mustard-300" : "text-patty-700"}`}
                >
                  {deal.tag ? `${deal.tag} · ${deal.serves}` : deal.serves}
                </p>

                <ul className="mt-4 space-y-2 text-sm">
                  {deal.items.map((text) => (
                    <li key={text} className="flex items-start gap-2">
                      <FiCheck
                        aria-hidden="true"
                        className={`mt-0.5 shrink-0 text-base ${dark ? "text-lettuce-400" : "text-lettuce-600"}`}
                      />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <div className="flex items-baseline gap-2">
                    <span
                      className={`text-2xl font-extrabold ${dark ? "text-white" : "text-patty-800"}`}
                    >
                      {formatPrice(deal.price)}
                    </span>
                    <span
                      className={`text-sm line-through ${dark ? "text-bun-200/80" : "text-patty-700"}`}
                    >
                      {formatPrice(deal.oldPrice)}
                    </span>
                  </div>
                  {incart ? (
                    <button
                      type="button"
                      onClick={() => dispatch(DeleteCartItem(deal.id))}
                      aria-label={`Order ${deal.name} deal`}
                      className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        dark
                          ? "bg-mustard-400 text-patty-800 hover:bg-mustard-300 focus-visible:outline-mustard-400"
                          : "bg-ketchup-600 text-white hover:bg-ketchup-700 focus-visible:outline-ketchup-500"
                      }`}
                    >
                      <FiShoppingCart aria-hidden="true" />
                      Remove from Cart
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => dispatch(setCartItem(deal.id))}
                      aria-label={`Order ${deal.name} deal`}
                      className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        dark
                          ? "bg-mustard-400 text-patty-800 hover:bg-mustard-300 focus-visible:outline-mustard-400"
                          : "bg-ketchup-600 text-white hover:bg-ketchup-700 focus-visible:outline-ketchup-500"
                      }`}
                    >
                      <FiShoppingCart aria-hidden="true" />
                      Add to Cart
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default DealsCombos;
