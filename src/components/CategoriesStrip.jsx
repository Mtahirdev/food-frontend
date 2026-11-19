import { useState } from "react";
import { FaHamburger, FaPizzaSlice, FaDrumstickBite, FaIceCream } from "react-icons/fa";
import { GiFrenchFries, GiSodaCan } from "react-icons/gi";

const CATEGORIES = [
  { id: "burgers", label: "Burgers", icon: FaHamburger },
  { id: "pizza", label: "Pizza", icon: FaPizzaSlice },
  { id: "chicken", label: "Chicken", icon: FaDrumstickBite },
  { id: "fries", label: "Fries & Sides", icon: GiFrenchFries },
  { id: "drinks", label: "Drinks", icon: GiSodaCan },
  { id: "desserts", label: "Desserts", icon: FaIceCream },
];

/**
 * Row of category buttons shown under the slider.
 * Mobile: scrolls sideways. Tablet and up: centered.
 *
 * Props:
 *  - selected: id of the active category (optional)
 *  - onSelect: called with the category id when one is clicked
 */
const CategoriesStrip = ({ selected = null, onSelect }) => {
  const [active, setActive] = useState(selected);

  return (
    <section aria-label="Browse by category" className="bg-bun-100 py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="mb-5 text-2xl font-bold text-patty-800">What are you craving?</h2>

        <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 md:justify-center md:gap-8 [&::-webkit-scrollbar]:hidden">
          {CATEGORIES.map(({ id, label, icon: Icon }) => {
            const isActive = active === id;

            return (
              <button
                key={id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActive(id);
                  onSelect?.(id);
                }}
                className="group flex w-20 shrink-0 snap-start flex-col items-center gap-2 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ketchup-500 sm:w-24"
              >
                <span
                  className={`flex h-16 w-16 items-center justify-center rounded-full border text-3xl transition sm:h-20 sm:w-20 sm:text-4xl ${
                    isActive
                      ? "border-ketchup-600 bg-ketchup-600 text-white shadow-md"
                      : "border-bun-200 bg-white text-ketchup-600 group-hover:border-ketchup-500 group-hover:bg-ketchup-50"
                  }`}
                >
                  <Icon aria-hidden="true" />
                </span>

                <span
                  className={`text-center text-sm leading-tight ${
                    isActive ? "font-bold text-ketchup-700" : "font-medium text-patty-800"
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoriesStrip;
