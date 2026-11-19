import { FaHamburger, FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import { FiMapPin, FiPhone, FiMail, FiClock, FiNavigation } from "react-icons/fi";

// Change these to your real details.
const BRAND = "FastBite";
const ADDRESS = "Your restaurant address, City"; // used for the map and the directions link
const PHONE = "+92 300 0000000";
const EMAIL = "hello@fastbite.com";
const HOURS = "Every day, 11:00 AM to 12:00 AM";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Deals", href: "/deals" },
  { label: "Contact", href: "/contact" },
];

const SUPPORT_LINKS = [
  { label: "FAQ", href: "/faq" },
  { label: "Track order", href: "/track-order" },
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms and conditions", href: "/terms" },
];

const SOCIALS = [
  { label: "Facebook", href: "https://facebook.com", icon: FaFacebookF },
  { label: "Instagram", href: "https://instagram.com", icon: FaInstagram },
  { label: "TikTok", href: "https://tiktok.com", icon: FaTiktok },
];

/**
 * Location map (iframe) followed by the site footer.
 */
const Footer = () => {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`;
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`;

  const linkClass =
    "text-bun-200 transition hover:text-mustard-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mustard-400";

  return (
    <footer>
      {/* Location */}
      <section aria-labelledby="location-heading" className="border-t border-bun-200 bg-bun-100">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 id="location-heading" className="text-2xl font-bold text-patty-800 sm:text-3xl">
              Visit us
            </h2>
            <p className="mt-1 flex items-start gap-2 text-patty-700">
              <FiMapPin aria-hidden="true" className="mt-1 shrink-0 text-ketchup-600" />
              {ADDRESS}
            </p>
          </div>

          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-fit items-center gap-2 rounded-xl bg-ketchup-600 px-5 py-3 font-semibold text-white transition hover:bg-ketchup-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ketchup-500"
          >
            <FiNavigation aria-hidden="true" />
            Get directions
          </a>
        </div>

        <iframe
          title={`Map showing the location of ${BRAND}`}
          src={mapSrc}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          className="block h-72 w-full border-0 sm:h-96"
        />
      </section>

      {/* Footer */}
      <div className="bg-patty-900 text-bun-200">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <a href="/" className="flex w-fit items-center gap-2" aria-label={`${BRAND} home`}>
              <FaHamburger aria-hidden="true" className="text-2xl text-mustard-400" />
              <span className="text-xl font-extrabold tracking-tight text-white">{BRAND}</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Fresh burgers, pizza and fries, made to order and delivered hot.
            </p>

            <ul className="mt-5 flex gap-3">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-patty-800 text-white transition hover:bg-ketchup-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mustard-400"
                  >
                    <Icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <nav aria-label="Quick links">
            <h3 className="font-semibold text-white">Quick links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={linkClass}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Support */}
          <nav aria-label="Support">
            <h3 className="font-semibold text-white">Support</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SUPPORT_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={linkClass}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <FiPhone aria-hidden="true" className="mt-0.5 shrink-0 text-mustard-400" />
                <a href={`tel:${PHONE.replace(/\s/g, "")}`} className={linkClass}>
                  {PHONE}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FiMail aria-hidden="true" className="mt-0.5 shrink-0 text-mustard-400" />
                <a href={`mailto:${EMAIL}`} className={linkClass}>
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FiClock aria-hidden="true" className="mt-0.5 shrink-0 text-mustard-400" />
                <span>{HOURS}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-patty-800">
          <p className="mx-auto max-w-7xl px-4 py-5 text-center text-sm sm:px-6 sm:text-left">
            © {new Date().getFullYear()} {BRAND}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
