import { useEffect, useState } from "react";
import {
  FaDrumstickBite,
  FaHamburger,
  FaIceCream,
  FaPizzaSlice,
} from "react-icons/fa";
import { GiFrenchFries, GiNoodles, GiSodaCan, GiTacos } from "react-icons/gi";
import {
  FiMinus,
  FiPlus,
  FiTrash2,
  FiShoppingCart,
  FiLock,
} from "react-icons/fi";
import Checkout from "./Checkout";
import { useDispatch, useSelector } from "react-redux";
import {
  Clearcart,
  decrement,
  DeleteCartItem,
  FetchCartLocalStroage,
  increment,
} from "../store/feature/Cartsetup.js";
import { useParams } from "react-router-dom";
import OrderPlaced from "./Second/OrderPlaced.jsx";

const CURRENCY = "Rs.";
const DELIVERY_FEE = 150;
const FREE_DELIVERY_FROM = 5000;
const MAX_QTY = 20;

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

const Cart = ({ onCheckout, contactPhone, onhotel = false }) => {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const { fetchcartarr } = useSelector((state) => state.cartstore);
  const dispatch = useDispatch();
  const { id } = useParams();

  useEffect(() => {
    dispatch(FetchCartLocalStroage());
  }, [dispatch]);

  const itemCount = fetchcartarr.reduce((sum, i) => sum + i.qyt, 0);
  const subtotal = fetchcartarr.reduce((sum, i) => sum + i.price * i.qyt, 0);
  const freeDelivery = subtotal >= FREE_DELIVERY_FROM;
  const delivery = fetchcartarr.length === 0 || freeDelivery ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;
  const progress = Math.min(100, (subtotal / FREE_DELIVERY_FROM) * 100);

  const handleCheckout = () => {
    if (!onhotel) {
      setCheckoutOpen(true);
    } else {
      setOrderPlaced(true);
      dispatch(Clearcart());
    }
  };

  const handlePlaceOrder = async (details) => {
    const result = await onCheckout?.({
      items: fetchcartarr,
      subtotal,
      delivery,
      total,
      ...details,
    });
    setOrderPlaced(true);
    dispatch(Clearcart());
    return result;
  };

  const handleCloseCheckout = () => {
    setCheckoutOpen(false);
  };

  const stepBtn =
    "flex h-9 w-9 items-center justify-center text-patty-800 transition hover:bg-bun-200 focus-visible:outline-2 focus-visible:outline-ketchup-500 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent";

  if (orderPlaced) return <OrderPlaced open={true} />;

  if (fetchcartarr.length === 0) {
    return (
      <main className="bg-bun-100 py-16 sm:py-24 h-screen">
        <div className="mx-auto flex max-w-md flex-col items-center px-4 text-center">
          <span className="flex h-24 w-24 items-center justify-center rounded-full bg-bun-200 text-4xl text-bun-500">
            <FiShoppingCart aria-hidden="true" />
          </span>
          <h1 className="mt-6 text-2xl font-bold text-patty-800">
            Your cart is empty
          </h1>
          <p className="mt-2 text-patty-700">
            Add something tasty from the menu and it will show up here.
          </p>
          <a
            href={onhotel ? `/menu/${id}` : "/menu"}
            className="mt-6 rounded-xl bg-ketchup-600 px-8 py-3 font-semibold text-white transition hover:bg-ketchup-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500"
          >
            Browse the menu
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-bun-100 scrollbar-none py-10 sm:py-16 h-screen overflow-scroll">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <header className="mb-8 flex items-end justify-between gap-4">
          <h1 className="text-3xl font-bold text-patty-800 sm:text-4xl">
            Your cart{" "}
            <span className="text-xl font-medium text-patty-700">
              ({itemCount} {itemCount === 1 ? "item" : "items"})
            </span>
          </h1>
          <button
            type="button"
            onClick={() => dispatch(Clearcart())}
            className="shrink-0 text-sm font-semibold text-ketchup-600 hover:text-ketchup-700 hover:underline focus-visible:outline-2 focus-visible:outline-ketchup-500"
          >
            Clear cart
          </button>
        </header>

        <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
          {/* Items */}
          <ul
            aria-label="Items in your cart"
            className="space-y-4 lg:col-span-2"
          >
            {fetchcartarr.map((item) => {
              const Icon = CATEGORY_ICONS[item.category] || FaHamburger;

              return (
                <li
                  key={item.id}
                  className="flex gap-4 rounded-2xl border border-bun-200 bg-white p-4"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 shrink-0 rounded-xl object-cover sm:h-24 sm:w-24"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={item.name}
                      className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-bun-200 text-3xl text-bun-500 sm:h-24 sm:w-24 sm:text-4xl"
                    >
                      <Icon aria-hidden="true" />
                    </div>
                  )}

                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="font-semibold leading-snug text-patty-800">
                          {item.name}
                        </h2>
                        <p className="text-sm text-patty-700">
                          {formatPrice(item.price)} each
                        </p>
                      </div>
                      <p className="shrink-0 font-bold text-patty-800">
                        {formatPrice(item.price * item.qyt)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="inline-flex items-center overflow-hidden rounded-xl border border-bun-200">
                        <button
                          type="button"
                          onClick={() => dispatch(decrement(item.id))}
                          disabled={item.qyt <= 1}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className={stepBtn}
                        >
                          <FiMinus aria-hidden="true" />
                        </button>
                        <span
                          className="w-9 text-center font-semibold text-patty-800"
                          aria-label={`Quantity ${item.qyt}`}
                        >
                          {item.qyt}
                        </span>
                        <button
                          type="button"
                          onClick={() => dispatch(increment(item.id))}
                          disabled={item.qyt >= MAX_QTY}
                          aria-label={`Increase quantity of ${item.name}`}
                          className={stepBtn}
                        >
                          <FiPlus aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => dispatch(DeleteCartItem(item.id))}
                        aria-label={`Remove ${item.name} from cart`}
                        className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-patty-700 transition hover:bg-ketchup-50 hover:text-ketchup-700 focus-visible:outline-2 focus-visible:outline-ketchup-500"
                      >
                        <FiTrash2 aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Summary */}
          <aside
            aria-labelledby="summary-heading"
            className="h-fit rounded-2xl border border-bun-200 bg-white p-6 lg:sticky lg:top-24"
          >
            <h2
              id="summary-heading"
              className="text-xl font-bold text-patty-800"
            >
              Order summary
            </h2>

            {!onhotel && (
              <div className="mt-4 rounded-xl bg-mustard-50 p-3">
                <p className="text-sm text-patty-800">
                  {freeDelivery
                    ? "You get free delivery on this order."
                    : `Add ${formatPrice(FREE_DELIVERY_FROM - subtotal)} more for free delivery.`}
                </p>
                <div
                  aria-hidden="true"
                  className="mt-2 h-2 overflow-hidden rounded-full bg-mustard-100"
                >
                  <div
                    className="h-full rounded-full bg-lettuce-500 transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            <dl className="mt-5 space-y-3 text-patty-700" aria-live="polite">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="font-medium text-patty-800">
                  {formatPrice(subtotal)}
                </dd>
              </div>
              {!onhotel && (
                <div className="flex justify-between">
                  <dt>Delivery</dt>
                  <dd
                    className={`font-medium ${delivery === 0 ? "text-lettuce-600" : "text-patty-800"}`}
                  >
                    {delivery === 0 ? "Free" : formatPrice(delivery)}
                  </dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt>Time</dt>
                <dd className="font-medium text-patty-800">35 min</dd>
              </div>
              <div className="flex justify-between border-t border-bun-200 pt-3 text-lg">
                <dt className="font-bold text-patty-800">Total</dt>
                <dd className="font-extrabold text-patty-800">
                  {formatPrice(total)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={handleCheckout}
              aria-haspopup="dialog"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-ketchup-600 py-3.5 font-semibold text-white transition hover:bg-ketchup-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500"
            >
              <FiLock aria-hidden="true" />
              {onhotel ? "Place Order" : "Proceed to checkout"}
            </button>

            {!onhotel && (
              <a
                href="/menu"
                className="mt-4 block text-center text-sm font-semibold text-ketchup-600 hover:text-ketchup-700 hover:underline"
              >
                Continue shopping
              </a>
            )}
          </aside>
        </div>
      </div>

      <Checkout
        open={checkoutOpen}
        onClose={handleCloseCheckout}
        total={total}
        onPlaceOrder={handlePlaceOrder}
        contactPhone={contactPhone}
      />
    </main>
  );
};

export default Cart;
