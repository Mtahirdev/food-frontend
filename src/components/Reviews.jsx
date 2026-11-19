import { useState } from "react";
import { FaStar, FaQuoteLeft } from "react-icons/fa";
import { GrPrevious, GrNext } from "react-icons/gr";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Keyboard, A11y } from "swiper/modules";
import "swiper/css";

// Placeholder reviews: replace with real customer reviews.
const REVIEWS = [
  { id: 1, name: "Ayesha K.", rating: 5, order: "Double Smash Burger", text: "The burger arrived hot and the patty was juicy. Easily the best smash burger I've had for the price." },
  { id: 2, name: "Hamza R.", rating: 5, order: "Family Feast", text: "Ordered the Family Feast for a get-together and everything was packed well. Nobody had room for dessert." },
  { id: 3, name: "Sana M.", rating: 4, order: "BBQ Chicken Pineapple Pizza", text: "Great flavor and plenty of cheese. The crust could be a little crispier, but I'd order it again." },
  { id: 4, name: "Bilal A.", rating: 5, order: "Loaded Cheese Fries", text: "These fries are dangerous. Crispy, loaded and still hot when they reached my door." },
  { id: 5, name: "Fatima Z.", rating: 5, order: "Crispy Chicken Burger", text: "Crunchy chicken, fresh lettuce and a soft bun. Delivery was quicker than the time shown in the app." },
  { id: 6, name: "Usman T.", rating: 4, order: "Burger Combo", text: "Good value combo. The drink was a bit small, but the burger and fries made up for it." },
  { id: 7, name: "Maryam S.", rating: 5, order: "Veggie Garden Pizza", text: "Finally a veggie pizza that doesn't feel like an afterthought. Fresh toppings and a nice sauce." },
  { id: 8, name: "Ali H.", rating: 5, order: "Spicy Zinger Burger", text: "Proper heat without being too much. The chili mayo works really well with the crispy chicken." },
  { id: 9, name: "Hira N.", rating: 4, order: "Snack Box", text: "Perfect for sharing with a friend. The peri peri fries were my favorite. Would like more dip, though." },
];

const average = REVIEWS.reduce((sum, r) => sum + r.rating, 0) / REVIEWS.length;

/**
 * Customer reviews slider (Swiper).
 * 1 review per view on mobile, 2 on tablet, 3 on desktop.
 * Autoplay pauses on hover and is off for users who prefer reduced motion.
 */
const Reviews = () => {
  const [swiper, setSwiper] = useState(null);

  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const arrowClass =
    "flex h-11 w-11 items-center justify-center rounded-full border border-bun-200 bg-white text-lg text-patty-800 transition hover:border-ketchup-600 hover:bg-ketchup-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500";

  return (
    <section aria-labelledby="reviews-heading" className="border-t border-bun-200 bg-bun-100 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 id="reviews-heading" className="text-2xl font-bold text-patty-800 sm:text-3xl">
              What our customers say
            </h2>
            <p className="mt-2 flex items-center gap-2 text-patty-700">
              <span className="flex items-center gap-1 text-mustard-500" aria-hidden="true">
                <FaStar />
              </span>
              <span>
                <strong className="text-patty-800">{average.toFixed(1)}</strong> average from {REVIEWS.length} reviews
              </span>
            </p>
          </div>

          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => swiper?.slidePrev()} aria-label="Previous reviews" className={arrowClass}>
              <GrPrevious />
            </button>
            <button type="button" onClick={() => swiper?.slideNext()} aria-label="Next reviews" className={arrowClass}>
              <GrNext />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Autoplay, Keyboard, A11y]}
          onSwiper={setSwiper}
          loop
          grabCursor
          keyboard={{ enabled: true }}
          autoplay={
            reduceMotion
              ? false
              : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }
          }
          slidesPerView={1}
          spaceBetween={16}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 24 },
          }}
        >
          {REVIEWS.map((r) => {
            const initials = r.name
              .split(" ")
              .map((part) => part[0])
              .join("")
              .replace(".", "");

            return (
              <SwiperSlide key={r.id} className="h-auto!">
                <figure className="flex h-full flex-col rounded-2xl border border-bun-200 bg-white p-6">
                  <div className="flex items-center justify-between">
                    <FaQuoteLeft aria-hidden="true" className="text-2xl text-mustard-400" />

                    <div
                      role="img"
                      aria-label={`Rated ${r.rating} out of 5`}
                      className="flex gap-0.5 text-sm"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <FaStar
                          key={n}
                          aria-hidden="true"
                          className={n <= r.rating ? "text-mustard-500" : "text-bun-200"}
                        />
                      ))}
                    </div>
                  </div>

                  <blockquote className="mt-4 flex-1 text-patty-700">{r.text}</blockquote>

                  <figcaption className="mt-6 flex items-center gap-3 border-t border-bun-200 pt-4">
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ketchup-100 font-bold text-ketchup-700"
                    >
                      {initials}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-patty-800">{r.name}</span>
                      <span className="block truncate text-sm text-patty-700">Ordered {r.order}</span>
                    </span>
                  </figcaption>
                </figure>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
};

export default Reviews;
