import { useState } from "react";
import { GrPrevious, GrNext } from "react-icons/gr";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Keyboard, A11y } from "swiper/modules";
import "swiper/css";
import slideone from "../assets/slideone.jpg";
import slidetwo from "../assets/slidetwo.jpg";
import slidethree from "../assets/slidethree.jpg";
import slidefour from "../assets/slidefour.jpg";

/**
 * Hero image slider.
 *
 * Props:
 *  - images:   array of image URLs, or objects like { src, alt }
 *  - interval: autoplay delay in ms (default 3000)
 *  - className: extra classes for the wrapper
 */
let arr = [
  { src: slideone, alt: "food img" },
  { src: slidetwo, alt: "food img" },
  { src: slidethree, alt: "food img" },
  { src: slidefour, alt: "food img" },
];
const Slider = ({ images = arr, interval = 3000, className = "" }) => {
  const [swiper, setSwiper] = useState(null);
  const [active, setActive] = useState(0);

  const slides = images.map((img, i) =>
    typeof img === "string" ? { src: img, alt: `Slide ${i + 1}` } : img,
  );
  const hasMany = slides.length > 1;

  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const arrowClass =
    "absolute top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-bun-100/90 text-lg text-patty-800 shadow-sm transition hover:bg-ketchup-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500 md:flex";

  if (!slides.length) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured offers"
      className={`relative w-full overflow-hidden bg-patty-900 `}
    >
      <Swiper
        slidesPerView={1}
        loop={hasMany}
        modules={[Autoplay, Keyboard, A11y]}
        keyboard={{ enabled: true }}
        autoplay={
          hasMany && !reduceMotion
            ? {
                delay: interval,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
            : false
        }
        onSwiper={setSwiper}
        onSlideChange={(s) => setActive(s.realIndex)}
      >
        {slides.map(({ src, alt }, i) => (
          <SwiperSlide key={i}>
            <img
              src={src}
              alt={alt}
              loading={i === 0 ? "eager" : "lazy"}
              className="block h-72 w-full object-cover sm:h-96 lg:h-140"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Gradient overlay: keeps the navbar and dots readable on any photo */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-b from-patty-900/60 via-transparent to-patty-900/40" />

      {hasMany && (
        <>
          <button
            type="button"
            onClick={() => swiper?.slidePrev()}
            aria-label="Previous slide"
            className={`${arrowClass} left-4 lg:left-6`}
          >
            <GrPrevious />
          </button>
          <button
            type="button"
            onClick={() => swiper?.slideNext()}
            aria-label="Next slide"
            className={`${arrowClass} right-4 lg:right-6`}
          >
            <GrNext />
          </button>

          {/* Dots */}
          <div className="absolute inset-x-0 bottom-4 z-20 flex justify-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => swiper?.slideToLoop(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={active === i}
                className={`h-2.5 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mustard-400 ${
                  active === i
                    ? "w-8 bg-mustard-400"
                    : "w-2.5 bg-bun-100/70 hover:bg-bun-100"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default Slider;
