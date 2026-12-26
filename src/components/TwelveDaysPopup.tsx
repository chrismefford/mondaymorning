import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { X, MapPin } from "lucide-react";
import { TWELVE_DAYS, dayFor, shopsLabel, siteToday } from "@/data/twelveDays";

// Daily "today's deal" card for the 12 Days of Sober (src/data/twelveDays.ts).
// A slide-in card, NOT a full-screen modal: bottom sheet on phones, corner card
// on desktop, no overlay, page stays usable (Google demotes mobile pages behind
// intrusive interstitials). Once per visitor per San Diego day; closing it keeps
// it closed until tomorrow. Silent on "Announced soon" days, on days with no
// deal (Christmas), outside Dec 15 to 27, and on the pages below.
const HIDE_ON = ["/12-days", "/batched-vibations", "/cart", "/checkout", "/order-confirmation", "/auth", "/admin", "/blog-import"];
const SEEN_KEY = "mm-12days-seen";

const readSeen = () => {
  try {
    return localStorage.getItem(SEEN_KEY);
  } catch {
    return null;
  }
};
const writeSeen = (v: string) => {
  try {
    localStorage.setItem(SEEN_KEY, v);
  } catch {
    /* private mode: it just shows again next visit */
  }
};

const TwelveDaysPopup = () => {
  const { pathname, search } = useLocation();
  const [open, setOpen] = useState(false);
  const today = siteToday();
  const day = dayFor(today);
  const hidden = HIDE_ON.some((p) => pathname === p || pathname.startsWith(`${p}/`)) || pathname.startsWith("/card/") ||
    // A link that opens a form (/services?form=...): keep the card off the Send button.
    (pathname === "/services" && new URLSearchParams(search).has("form"));
  const eligible = !!day && !day.soon && !hidden;

  useEffect(() => {
    if (!eligible || readSeen() === today) return;
    const t = setTimeout(() => setOpen(true), 2500);
    return () => clearTimeout(t);
  }, [eligible, today]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!eligible || !open || !day) return null;

  function close() {
    writeSeen(today);
    setOpen(false);
  }

  return (
    <div
      role="dialog"
      aria-labelledby="twelve-days-title"
      className="fixed z-[70] inset-x-4 bottom-4 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[380px] rounded-2xl border border-gold/60 bg-teal-dark text-cream shadow-2xl animate-in slide-in-from-bottom-4 fade-in duration-300"
    >
      <button
        type="button"
        onClick={close}
        aria-label="Close"
        className="absolute right-2.5 top-2.5 rounded-full p-1.5 text-cream/80 hover:text-cream hover:bg-cream/10 transition-colors"
      >
        <X className="h-4 w-4" />
      </button>

      <div className="p-5 pr-10 space-y-2.5">
        <p className="font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-gold">
          {TWELVE_DAYS.name} <span className="mx-1">✦</span> Day {day.n} of 12
        </p>
        <h2 id="twelve-days-title" className="font-serif text-2xl leading-tight">
          {day.title}
        </h2>
        <p className="font-sans text-sm text-cream/90">{day.detail}</p>
        {day.note && <p className="font-sans text-xs font-semibold text-gold">{day.note}</p>}
        <p className="inline-flex items-center gap-1.5 font-sans text-xs text-cream/75">
          <MapPin className="h-3.5 w-3.5" />
          Today, {shopsLabel(day.shops)}
        </p>
        <div className="pt-1">
          <Link
            to={TWELVE_DAYS.path}
            onClick={close}
            className="inline-flex items-center justify-center rounded-full bg-gold px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-wider text-forest hover:bg-cream transition-colors"
          >
            See all 12 days
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TwelveDaysPopup;
