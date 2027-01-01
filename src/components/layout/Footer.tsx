import { FOOTER_GUIDES } from "@/data/footerLinks";
import { useState } from "react";
import { Facebook, Instagram, Settings } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNewsletterSubscribe } from "@/hooks/useNewsletterSubscribe";
import { useLocationHours } from "@/hooks/useLocationHours";
import { getLocation, compactHours } from "@/data/locations";
import HolidayHours from "@/components/HolidayHours";
import ContactFormDialog from "@/components/ContactFormDialog";
import logoSecondaryGreen from "@/assets/logo-mm-stacked-green.webp";
import appIcon from "@/assets/brand/drink-differently-app-icon.png";
import stampWhite from "@/assets/stamp-white.svg";
import textureGreen from "@/assets/texture-green.webp";

// Hours for one shop, live from Google (refreshed weekly server-side) and
// folded into compact grouped lines. Falls back to the built-in hours in
// locations.ts if Google is unreachable, so the footer is never blank.
const FooterHours = ({ slug }: { slug: string }) => {
  const { data: liveHours } = useLocationHours();
  const loc = getLocation(slug);
  const live = liveHours?.[slug];

  if (loc?.temporarilyClosed) {
    return (
      <p className="font-sans text-sm uppercase tracking-wide text-forest-deep font-bold">
        Temporarily closed
      </p>
    );
  }

  if (live && live.weekdayText.length > 0 && !loc?.hoursLabel) {
    return (
      <div className="space-y-1">
        {compactHours(live.weekdayText).map((h, i) => (
          <p
            key={i}
            className={`font-sans text-sm uppercase tracking-wide ${
              h.closed ? "text-forest-deep font-bold" : "text-forest"
            }`}
          >
            {h.days}&nbsp;&nbsp;{h.time}
          </p>
        ))}
      </div>
    );
  }

  if (loc?.hours) {
    return (
      <div className="space-y-1">
        {loc.hours.map((h, i) => (
          <p
            key={i}
            className={`font-sans text-sm uppercase tracking-wide ${
              h.special ? "text-forest-deep font-bold" : "text-forest"
            }`}
          >
            {h.days}&nbsp;&nbsp;{h.time}
          </p>
        ))}
      </div>
    );
  }

  return (
    <p className="font-sans text-sm text-forest uppercase tracking-wide">
      See our Google listing for hours
    </p>
  );
};

const Footer = () => {
  const [email, setEmail] = useState("");
  const { subscribe, isLoading } = useNewsletterSubscribe();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await subscribe(email);
    if (success) {
      setEmail("");
    }
  };
  return (
    <footer className="brand-type bg-gold-warm text-forest py-8 lg:py-9 relative overflow-hidden">
      {/* Organic texture background */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: `url(${textureGreen})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      />
      
      {/* Grain texture */}
      <div className="grain absolute inset-0 pointer-events-none opacity-30" />
      
      {/* Decorative stamp */}
      <div className="absolute -bottom-32 -right-32 w-80 lg:w-[28rem] opacity-[0.03] pointer-events-none">
        <img src={stampWhite} alt="" className="w-full h-full" />
      </div>

      <div className="mx-auto max-w-[1700px] px-6 lg:px-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <img
              src={logoSecondaryGreen}
              alt="Monday Morning"
              className="h-12 w-auto mb-3"
            />
            <p className="font-sans text-sm text-forest leading-relaxed mb-4 max-w-xs">
              Born on the coast, made for every moment. San Diego, California.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="https://instagram.com/mondaymorning.af" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border-2 border-forest/50 flex items-center justify-center text-forest hover:text-forest-deep hover:border-forest-deep hover:bg-forest/10 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/mondaymorningaf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border-2 border-forest/50 flex items-center justify-center text-forest hover:text-forest-deep hover:border-forest-deep hover:bg-forest/10 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.tiktok.com/@mondaymorning.af"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border-2 border-forest/50 flex items-center justify-center text-forest hover:text-forest-deep hover:border-forest-deep hover:bg-forest/10 transition-colors"
                aria-label="TikTok"
              >
                {/* lucide-react has no TikTok icon, so the mark is inline */}
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.6-2.6 2.6 2.6 0 0 1 3.37-2.49V9.66a5.7 5.7 0 0 0-.77-.05 5.69 5.69 0 0 0-5.69 5.69A5.69 5.69 0 0 0 9.86 21a5.69 5.69 0 0 0 5.68-5.69V9.01a7.33 7.33 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.24-1.48z" />
                </svg>
              </a>
              <ContactFormDialog />
            </div>

            {/* Get the Drink Differently app (PWA) */}
            <a
              href="https://drink-differently.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-3 group"
            >
              <img
                src={appIcon}
                alt="Drink Differently app icon"
                className="w-11 h-11 rounded-xl border border-forest/15 shadow-sm"
              />
              <span className="leading-tight">
                <span className="block font-sans text-[10px] uppercase tracking-[0.15em] text-forest/55">
                  Get the app
                </span>
                <span className="block font-sans text-sm font-bold text-forest group-hover:text-forest-deep transition-colors">
                  Drink Differently
                </span>
              </span>
            </a>
          </div>

          {/* Pacific Beach Location */}
          <div className="lg:col-span-2">
            <h4 className="font-script text-2xl text-forest-deep mb-1">
              <Link to="/locations/pacific-beach" onClick={() => window.scrollTo(0, 0)} className="hover:underline">Pacific Beach</Link>
            </h4>
            <div className="mt-3 space-y-1.5">
              <p className="font-sans text-sm text-forest/90 uppercase tracking-wide">
                1854 Garnet Ave.<br />
                San Diego, CA 92109
              </p>
              <HolidayHours
                slug="pacific-beach"
                className="space-y-1 pb-1"
                titleClass="font-sans text-xs font-semibold uppercase tracking-wider text-forest-deep"
                lineClass="font-sans text-sm uppercase tracking-wide text-forest"
              />
              <FooterHours slug="pacific-beach" />
            </div>
          </div>

          {/* Ocean Beach Location */}
          <div className="lg:col-span-2">
            <h4 className="font-script text-2xl text-forest-deep mb-1">
              <Link to="/locations/ocean-beach" onClick={() => window.scrollTo(0, 0)} className="hover:underline">Ocean Beach</Link>
            </h4>
            <div className="mt-3 space-y-1.5">
              <p className="font-sans text-sm text-forest/90 uppercase tracking-wide">
                4967 Newport Ave<br />
                San Diego, CA 92107
              </p>
              <HolidayHours
                slug="ocean-beach"
                className="space-y-1 pb-1"
                titleClass="font-sans text-xs font-semibold uppercase tracking-wider text-forest-deep"
                lineClass="font-sans text-sm uppercase tracking-wide text-forest"
              />
              <FooterHours slug="ocean-beach" />
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-wider mb-4 text-forest-deep">
              Stay Connected
            </h4>
            <p className="font-sans text-sm text-forest mb-4">
              Join The Sunrise Club for local events, new flavors, and good vibes.
            </p>
            <form className="flex gap-2" onSubmit={handleSubmit}>
              <Input
                type="email"
                aria-label="Email address"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                className="bg-white border-white text-forest placeholder:text-forest/40 focus:border-forest-deep"
              />
              <Button 
                type="submit"
                disabled={isLoading}
                className="shrink-0 bg-forest hover:bg-forest-deep text-cream font-semibold"
              >
                {isLoading ? "..." : "Join"}
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 pt-5 border-t border-forest/30 flex flex-col items-center gap-3">
          <nav aria-label="Shop and guides" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {FOOTER_GUIDES.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => window.scrollTo(0, 0)}
                className="font-sans text-xs font-semibold text-forest hover:text-forest-deep transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {[
              { label: "Privacy", path: "/privacy" },
              { label: "Terms", path: "/terms" },
              { label: "Shipping", path: "/shipping" },
              { label: "Returns", path: "/returns" },
              { label: "California Privacy", path: "/ccpa" },
              { label: "Accessibility", path: "/accessibility" },
              { label: "Gift Cards", path: "/gift-cards" },
              { label: "Partner With Us", path: "/services" },
              { label: "Stockists", path: "/stockists" },
              { label: "Press", path: "/press" },
            ].map((item) => (
              <Link 
                key={item.label}
                to={item.path}
                onClick={() => window.scrollTo(0, 0)}
                className="font-sans text-xs text-forest/70 hover:text-forest-deep transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link 
              to="/admin"
              className="font-sans text-xs text-forest/70 hover:text-forest-deep transition-colors flex items-center gap-1"
            >
              <Settings className="w-3 h-3" />
              Admin
            </Link>
          </div>
          <p className="font-sans text-xs text-forest/70 text-center">
            © {new Date().getFullYear()} Monday Morning. Made with ☀️ in San Diego.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
