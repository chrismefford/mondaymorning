import { getLocation } from "@/data/locations";
import { NYE, NYE_DRINKS, nyePickupNote, nyePickups } from "@/data/nyeDrinks";

/** New Year's Eve batched drinks on /events. Stop-by only; hides itself (src/data/nyeDrinks.ts). */
const NyeDrinks = () => {
  const pickups = nyePickups();
  if (!pickups.length) return null;

  return (
    <section className="container mx-auto px-4 lg:px-8 pb-10">
      <div className="rounded-2xl bg-forest-deep text-cream p-5 md:p-8 lg:grid lg:grid-cols-[1.5fr_1fr] lg:gap-10">
        <div>
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
            Stop by ✦ {pickups.map((p) => `${p.short} ${p.dayShort.replace(/^\w+, /, "")}`).join(" ✦ ")}
          </p>
          <h2 className="mt-2 font-serif text-3xl md:text-5xl leading-tight text-balance">{NYE.title}</h2>
          <p className="mt-3 font-sans text-base md:text-lg text-cream/90 max-w-xl text-pretty">
            Five drinks, batched fresh and all <span className="whitespace-nowrap">non-alcoholic.</span> No order needed, just stop by.
          </p>
          <p className="mt-3 font-sans text-base font-semibold text-gold max-w-xl text-pretty">{nyePickupNote()}</p>

          <div className={`mt-6 grid gap-3 ${pickups.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {pickups.map((p) => (
              <div key={p.slug} className="rounded-xl bg-cream text-forest-deep p-4">
                <h3 className="font-serif text-xl leading-tight">{p.shop}</h3>
                <p className="mt-1 font-sans text-sm font-semibold">{p.day}</p>
                <p className="font-sans text-sm font-semibold">{p.hours}</p>
                <a
                  href={getLocation(p.slug)?.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-[44px] items-center font-sans text-sm underline underline-offset-4"
                >
                  {p.address}
                </a>
              </div>
            ))}
          </div>

          <ul className="mt-6 divide-y divide-cream/20 border-t border-cream/20">
            {NYE_DRINKS.map((d) => (
              <li key={d.name} className="py-4">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-xl md:text-2xl leading-tight">{d.name}</h3>
                  <p className="shrink-0 font-sans text-sm font-semibold text-gold">
                    {d.size}, {d.price}
                  </p>
                </div>
                <p className="mt-1 font-sans text-sm md:text-base text-cream/90 text-pretty">{d.text}</p>
                <p className="mt-1 font-sans text-sm text-cream/75">Function: {d.made}</p>
              </li>
            ))}
          </ul>

          <p className="mt-2 font-sans text-sm text-cream/90 text-pretty">
            The gin and mezcal are non-alcoholic too.
          </p>
          <p className="mt-3 font-sans text-xs leading-relaxed text-cream/75 text-pretty">
            Before you sip: these are made with functional botanicals. Peary Chill has CBD, Pine &amp; Dandy has
            caffeine, and Summer Slay has kava and caffeine. Skip them if you're pregnant or nursing, don't mix them
            with alcohol, and check with your doctor first if you take medication or have a health condition.
          </p>
        </div>

        <img
          src={NYE.image}
          alt="New Year batched menu from Monday Morning with five non-alcoholic drinks and prices"
          width={1700}
          height={2200}
          loading="lazy"
          className="mt-6 lg:mt-0 lg:sticky lg:top-36 lg:self-start w-full h-auto rounded-xl"
        />
      </div>
    </section>
  );
};

export default NyeDrinks;
