import { useState } from "react";
import { FiPlus, FiEdit2, FiClock, FiTag, FiCheck } from "react-icons/fi";
import {
  FaHamburger,
  FaPizzaSlice,
  FaDrumstickBite,
  FaIceCream,
  FaStar,
} from "react-icons/fa";
import { GiFrenchFries, GiSodaCan, GiTacos, GiNoodles } from "react-icons/gi";
import products from "../../app/products.js";
import ProductForm from "../../components/Admin/ProductForm.jsx";
import DealForm from "../../components/Admin/DealForm.jsx";
import {
  DEFAULT_AVAILABILITY,
  availabilityInfo,
} from "../../components/Admin/AvailabilityField.jsx";
import Sidebar from "../../components/Admin/Sidebar.jsx";

const CURRENCY = "Rs.";

const CATEGORIES = [
  { id: "burgers", label: "Burgers", icon: FaHamburger },
  { id: "pizza", label: "Pizza", icon: FaPizzaSlice },
  { id: "chicken", label: "Chicken", icon: FaDrumstickBite },
  { id: "wraps", label: "Wraps", icon: GiTacos },
  { id: "pasta", label: "Pasta", icon: GiNoodles },
  { id: "fries", label: "Fries & Sides", icon: GiFrenchFries },
  { id: "drinks", label: "Drinks", icon: GiSodaCan },
  { id: "desserts", label: "Desserts", icon: FaIceCream },
];

// Sample deals (same shape as the Deals section on the home page)
const SAMPLE_DEALS = [
  {
    id: "family-feast",
    name: "Family Feast",
    serves: "Serves 4",
    tag: "Best value",
    featured: true,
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
    items: ["1 Loaded Cheese Fries", "1 Peri Peri Fries", "2 Soft Drinks"],
    price: 990,
    oldPrice: 1230,
  },
];

const formatPrice = (n) => `${CURRENCY} ${n.toLocaleString("en-US")}`;
const withAvailability = (item) => ({
  availability: DEFAULT_AVAILABILITY,
  ...item,
});
const closedForm = { open: false, edit: false, item: null };

const badgeClass = (available) =>
  available ? "bg-lettuce-600 text-white" : "bg-ketchup-100 text-ketchup-800";

/**
 * Admin menu page: add deals and products, and edit them.
 * Deals are shown first, then products grouped by category (with a category filter).
 * Every card shows its availability and has an Edit button that opens the matching form.
 *
 * Props:
 *  - initialProducts / initialDeals: starting lists (defaults: products.js and sample deals)
 *  - onSaveProduct(product, { edit }) / onSaveDeal(deal, { edit }): optional async functions, called
 *    before the list updates. Throw an error to stop the save and show the failure message in the form.
 */
const AdminMenu = ({
  initialProducts = products,
  initialDeals = SAMPLE_DEALS,
  onSaveProduct,
  onSaveDeal,
}) => {
  const [productList, setProductList] = useState(() =>
    initialProducts.map(withAvailability),
  );
  const [dealList, setDealList] = useState(() =>
    initialDeals.map(withAvailability),
  );
  const [filter, setFilter] = useState("all");
  const [productForm, setProductForm] = useState(closedForm);
  const [dealForm, setDealForm] = useState(closedForm);

  const saveProduct = async (values) => {
    await onSaveProduct?.(values, { edit: productForm.edit });
    setProductList((list) =>
      productForm.edit
        ? list.map((p) => (p.id === values.id ? { ...p, ...values } : p))
        : [
            ...list,
            { ...values, id: Math.max(0, ...list.map((p) => p.id)) + 1 },
          ],
    );
  };

  const saveDeal = async (values) => {
    await onSaveDeal?.(values, { edit: dealForm.edit });
    setDealList((list) =>
      dealForm.edit
        ? list.map((d) => (d.id === values.id ? { ...d, ...values } : d))
        : [...list, { ...values, id: `deal-${Date.now()}` }],
    );
  };

  const visibleCategories =
    filter === "all" ? CATEGORIES : CATEGORIES.filter((c) => c.id === filter);

  const editButton =
    "flex w-full items-center justify-center gap-2 rounded-xl border-2 border-ketchup-600 bg-white py-2 text-sm font-semibold text-ketchup-600 transition hover:bg-ketchup-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500";

  return (
    <>
      <div className="min-h-screen bg-bun-100 lg:flex">
        <Sidebar />

        {/* min-w-0 lets wide tables and cards shrink instead of pushing the page sideways */}
        <main className="min-w-0 flex-1">
          <div className="px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
            {/* Heading and the two add buttons */}
            <header className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-patty-800 sm:text-3xl">
                  Menu
                </h1>
                <p className="mt-1 text-patty-700">
                  Add and edit your deals and products.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() =>
                    setDealForm({ open: true, edit: false, item: null })
                  }
                  className="flex items-center justify-center gap-2 rounded-xl bg-mustard-400 px-5 py-3 font-semibold text-patty-800 transition hover:bg-mustard-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mustard-500"
                >
                  <FiPlus aria-hidden="true" className="text-xl" />
                  Add deal
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setProductForm({ open: true, edit: false, item: null })
                  }
                  className="flex items-center justify-center gap-2 rounded-xl bg-ketchup-600 px-5 py-3 font-semibold text-white transition hover:bg-ketchup-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500"
                >
                  <FiPlus aria-hidden="true" className="text-xl" />
                  Add product
                </button>
              </div>
            </header>

            {/* Deals */}
            <section aria-labelledby="deals-heading" className="mb-12">
              <h2
                id="deals-heading"
                className="mb-4 flex items-center gap-2 text-xl font-bold text-patty-800 sm:text-2xl"
              >
                Deals
                <span className="rounded-full bg-bun-200 px-2.5 py-0.5 text-sm font-semibold text-patty-800">
                  {dealList.length}
                </span>
              </h2>

              {dealList.length === 0 ? (
                <p className="rounded-2xl border border-bun-200 bg-white p-6 text-center text-patty-700">
                  No deals yet. Use Add deal to create one.
                </p>
              ) : (
                <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 2xl:grid-cols-4">
                  {dealList.map((deal) => {
                    const info = availabilityInfo(deal.availability);
                    const save = Math.round(
                      (1 - deal.price / deal.oldPrice) * 100,
                    );

                    return (
                      <li
                        key={deal.id}
                        className={`flex flex-col rounded-2xl border border-mustard-200 bg-mustard-50 p-5 ${
                          info.available ? "" : "opacity-80"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl text-ketchup-600">
                            <FiTag aria-hidden="true" />
                          </span>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-bold ${badgeClass(info.available)}`}
                          >
                            {info.label}
                          </span>
                        </div>

                        <h3 className="mt-4 text-lg font-bold text-patty-800">
                          {deal.name}
                        </h3>
                        <p className="text-sm text-patty-700">
                          {[deal.tag, deal.serves].filter(Boolean).join(" · ")}
                          {deal.featured && " · Featured"}
                        </p>

                        {info.time && (
                          <p className="mt-2 flex items-center gap-1.5 text-sm text-patty-700">
                            <FiClock aria-hidden="true" /> {info.time}
                          </p>
                        )}

                        <ul className="mt-4 space-y-1.5 text-sm text-patty-700">
                          {deal.items.slice(0, 4).map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <FiCheck
                                aria-hidden="true"
                                className="mt-0.5 shrink-0 text-lettuce-600"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                          {deal.items.length > 4 && (
                            <li className="pl-6 text-patty-700">
                              +{deal.items.length - 4} more
                            </li>
                          )}
                        </ul>

                        <div className="mt-auto pt-5">
                          <div className="flex flex-wrap items-baseline gap-x-2">
                            <span className="text-xl font-extrabold text-patty-800">
                              {formatPrice(deal.price)}
                            </span>
                            <span className="text-sm text-patty-700 line-through">
                              {formatPrice(deal.oldPrice)}
                            </span>
                            {save > 0 && (
                              <span className="text-sm font-semibold text-ketchup-700">
                                Save {save}%
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              setDealForm({
                                open: true,
                                edit: true,
                                item: deal,
                              })
                            }
                            aria-label={`Edit ${deal.name}`}
                            className={`${editButton} mt-4`}
                          >
                            <FiEdit2 aria-hidden="true" />
                            Edit
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

            {/* Products */}
            <section aria-labelledby="products-heading">
              <h2
                id="products-heading"
                className="mb-4 flex items-center gap-2 text-xl font-bold text-patty-800 sm:text-2xl"
              >
                Products
                <span className="rounded-full bg-bun-200 px-2.5 py-0.5 text-sm font-semibold text-patty-800">
                  {productList.length}
                </span>
              </h2>

              {/* Category filter */}
              <nav
                aria-label="Filter products by category"
                className="sticky top-16 z-20 -mx-4 mb-6 border-y border-bun-200 bg-bun-100/95 backdrop-blur sm:-mx-6 lg:top-0 lg:-mx-8"
              >
                <ul className="flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] sm:px-6 lg:px-8 [&::-webkit-scrollbar]:hidden">
                  {[
                    { id: "all", label: "All", count: productList.length },
                    ...CATEGORIES.map((c) => ({
                      ...c,
                      count: productList.filter((p) => p.category === c.id)
                        .length,
                    })),
                  ].map(({ id, label, count }) => {
                    const isActive = filter === id;

                    return (
                      <li key={id} className="shrink-0">
                        <button
                          type="button"
                          onClick={() => setFilter(id)}
                          aria-pressed={isActive}
                          className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500 ${
                            isActive
                              ? "border-ketchup-600 bg-ketchup-600 text-white"
                              : "border-bun-200 bg-white text-patty-800 hover:border-ketchup-500 hover:text-ketchup-600"
                          }`}
                        >
                          {label}
                          <span
                            className={`text-xs ${isActive ? "text-white/80" : "text-patty-700"}`}
                          >
                            {count}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="space-y-12">
                {visibleCategories.map(({ id, label, icon: Icon }) => {
                  const list = productList.filter((p) => p.category === id);
                  if (filter === "all" && list.length === 0) return null;

                  return (
                    <section key={id} aria-labelledby={`admin-${id}-heading`}>
                      <h3
                        id={`admin-${id}-heading`}
                        className="mb-4 flex items-center gap-3 text-lg font-bold text-patty-800 sm:text-xl"
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ketchup-100 text-xl text-ketchup-700">
                          <Icon aria-hidden="true" />
                        </span>
                        {label}
                        <span className="text-sm font-medium text-patty-700">
                          {list.length} {list.length === 1 ? "item" : "items"}
                        </span>
                      </h3>

                      {list.length === 0 ? (
                        <p className="rounded-2xl border border-bun-200 bg-white p-6 text-center text-patty-700">
                          No products in this category yet. Use Add product to
                          create one.
                        </p>
                      ) : (
                        <ul className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 xl:grid-cols-3 2xl:grid-cols-4">
                          {list.map((p) => {
                            const info = availabilityInfo(p.availability);
                            const discount = p.oldPrice
                              ? Math.round((1 - p.price / p.oldPrice) * 100)
                              : 0;

                            return (
                              <li
                                key={p.id}
                                className="flex flex-col overflow-hidden rounded-2xl border border-bun-200 bg-white"
                              >
                                <div className="relative">
                                  {p.image ? (
                                    <img
                                      src={p.image}
                                      alt={p.name}
                                      loading="lazy"
                                      className={`aspect-4/3 w-full object-cover ${info.available ? "" : "opacity-50 grayscale"}`}
                                    />
                                  ) : (
                                    <div
                                      role="img"
                                      aria-label={p.name}
                                      className={`flex aspect-4/3 w-full items-center justify-center bg-bun-200 text-6xl text-bun-500 ${
                                        info.available ? "" : "opacity-60"
                                      }`}
                                    >
                                      <Icon aria-hidden="true" />
                                    </div>
                                  )}

                                  <span
                                    className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${badgeClass(info.available)}`}
                                  >
                                    {info.label}
                                  </span>
                                  {p.popular && (
                                    <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-mustard-400 px-3 py-1 text-xs font-bold text-patty-800">
                                      <FaStar aria-hidden="true" /> Popular
                                    </span>
                                  )}
                                </div>

                                <div className="flex flex-1 flex-col p-4">
                                  <h4 className="font-semibold leading-snug text-patty-800">
                                    {p.name}
                                  </h4>
                                  <p className="mt-1.5 line-clamp-2 text-sm text-patty-700">
                                    {p.description}
                                  </p>

                                  {info.time && (
                                    <p className="mt-2 flex items-center gap-1.5 text-sm text-patty-700">
                                      <FiClock aria-hidden="true" /> {info.time}
                                    </p>
                                  )}

                                  <div className="mt-auto pt-4">
                                    <div className="flex flex-wrap items-center gap-2">
                                      <span className="rounded-full bg-mustard-400 px-3 py-1 text-sm font-bold text-patty-800">
                                        {formatPrice(p.price)}
                                      </span>
                                      {p.oldPrice && (
                                        <span className="text-xs text-patty-700 line-through">
                                          {formatPrice(p.oldPrice)}
                                        </span>
                                      )}
                                      {discount > 0 && (
                                        <span className="text-xs font-semibold text-ketchup-700">
                                          -{discount}%
                                        </span>
                                      )}
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() =>
                                        setProductForm({
                                          open: true,
                                          edit: true,
                                          item: p,
                                        })
                                      }
                                      aria-label={`Edit ${p.name}`}
                                      className={`${editButton} mt-3`}
                                    >
                                      <FiEdit2 aria-hidden="true" />
                                      Edit
                                    </button>
                                  </div>
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </section>
                  );
                })}
              </div>
            </section>

            <ProductForm
              open={productForm.open}
              edit={productForm.edit}
              initialValues={productForm.item}
              categories={CATEGORIES}
              onClose={() => setProductForm((f) => ({ ...f, open: false }))}
              onSubmit={saveProduct}
            />
            <DealForm
              open={dealForm.open}
              edit={dealForm.edit}
              initialValues={dealForm.item}
              onClose={() => setDealForm((f) => ({ ...f, open: false }))}
              onSubmit={saveDeal}
            />
          </div>
        </main>
      </div>
    </>
  );
};

export default AdminMenu;
