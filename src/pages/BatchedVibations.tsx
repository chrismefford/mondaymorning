import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, GlassWater, Leaf, MapPin, Snowflake, Store } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import {
  BATCHED,
  DRINKS,
  PICKUPS,
  batchedNow,
  cutoffLabel,
  isPickupOpen,
  pickupOfVariant,
  type BatchedDrink,
  type Pickup,
  type PickupId,
} from "@/data/batchedVibations";
// Pexels photos matched to each drink's flavor (credits in assets/batched/_credits.json)
import photoPumpkinElixir from "@/assets/batched/pumpkin-elixir.jpg";
import photoDreamyBananas from "@/assets/batched/dreamy-bananas.jpg";
import photoDemApples from "@/assets/batched/dem-apples.jpg";
import photoSummerEuphoria from "@/assets/batched/summer-euphoria.jpg";
import photoCitrusZen from "@/assets/batched/citrus-zen.jpg";
import photoNewFashioned from "@/assets/batched/new-fashioned.jpg";
import textureGreen from "@/assets/texture-green.webp";
import stampGold from "@/assets/stamp-gold.svg";

type MadeWith = { name: string; handle: string; img: string };

const CDN = "https://cdn.shopify.com/s/files/1/0902/1377/7708/files";
const KAVA_HAVEN: MadeWith = { name: "Kava Haven", handle: "kava-haven-kava-infused-spirit", img: `${CDN}/KavaHaven-NonAlcoholicSpirit.png` };
const DROMME_CALM: MadeWith = { name: "Drømme Calm", handle: "dromme-calm-founder-edition", img: `${CDN}/CalmFoundersEdition-NonAlcoholicSpirit.png` };
const CEYBON_CHILL: MadeWith = { name: "Ceybon Chill", handle: "ceybon-af-chill-af", img: `${CDN}/ChillAF-NonAlcoholicAperitif.png` };
const CEYBON_BRIGHT: MadeWith = { name: "Ceybon Bright", handle: "ceybon-af-bright-af", img: `${CDN}/BrightAF-NonAlcoholicAperitif.png` };
const APLOS_ARISE: MadeWith = { name: "Aplos Arise", handle: "ceybon-af-bright-af-copy", img: `${CDN}/Aplos-Arise.webp` };
const SENTIA_GOLD: MadeWith = { name: "Sentia GABA Gold", handle: "sentia-gaba-gold", img: `${CDN}/Sentia_-_Gaba_Gold_-_50cl.webp` };

// Photo, bottles and safety guidance per drink. `skip` is the functional-ingredient
// guidance from the Vibations tool, unchanged from the November page.
const EXTRA: Record<string, { photo: string; alt: string; madeWith: MadeWith[]; skip: string }> = {
  "pumpkin-elixir": {
    photo: photoPumpkinElixir, alt: "Warm drinks in pumpkin mugs by a fireplace", madeWith: [KAVA_HAVEN],
    skip: "you're pregnant or nursing, drinking alcohol, on sedatives, sleep aids, anti-anxiety or regular prescription meds, or have liver concerns or Parkinson's. Kava isn't for daily, long-term use.",
  },
  "dreamy-bananas": {
    photo: photoDreamyBananas, alt: "Creamy drink topped with banana slices and cinnamon", madeWith: [KAVA_HAVEN, DROMME_CALM],
    skip: "you're pregnant or nursing, drinking alcohol, on an antidepressant or other serotonin-affecting medication, on sedatives, sleep aids, anti-anxiety meds, blood thinners or regular prescription meds, or have an aspirin allergy, liver concerns, Parkinson's, or a thyroid or autoimmune condition. Kava isn't for daily, long-term use.",
  },
  "dem-apples": {
    photo: photoDemApples, alt: "Glass of apple juice with fresh green apples", madeWith: [CEYBON_CHILL],
    skip: "you're pregnant or nursing, on blood thinners or having surgery soon, or on blood-pressure or heart meds.",
  },
  "summer-euphoria": {
    photo: photoSummerEuphoria, alt: "Mango drink with red chili peppers and fresh mango", madeWith: [APLOS_ARISE, CEYBON_BRIGHT],
    skip: "you're pregnant or nursing, caffeine-sensitive, on blood thinners or having surgery soon, on blood-pressure, heart, diabetes or thyroid meds or an MAOI, or have G6PD deficiency.",
  },
  "citrus-zen": {
    photo: photoCitrusZen, alt: "Passionfruit and citrus drink over ice with limes", madeWith: [SENTIA_GOLD, KAVA_HAVEN],
    skip: "you're pregnant or nursing, drinking alcohol, on any medication, or have liver concerns, Parkinson's, or a thyroid or autoimmune condition. Don't drive for about 45 minutes. Kava isn't for daily, long-term use.",
  },
  "new-fashioned": {
    photo: photoNewFashioned, alt: "Old fashioned style drink with an orange peel", madeWith: [DROMME_CALM],
    skip: "you're on an antidepressant or other serotonin-affecting medication, on sedatives or blood thinners, have an aspirin allergy or a thyroid or autoimmune condition, or are pregnant or nursing.",
  },
};

const DrinkCard = ({ d, pickup, anyOpen, onNeedPickup }: { d: BatchedDrink; pickup: Pickup | null; anyOpen: boolean; onNeedPickup: () => void }) => {
  const { addLines, isLoading } = useCart();
  const x = EXTRA[d.slug];
  const variant = pickup ? d.variants[pickup.id] : null;

  const order = async () => {
    // Checked again on tap, in case the page was left open past the cutoff.
    if (!pickup || !variant || !isPickupOpen(pickup)) return onNeedPickup();
    await addLines([{ merchandiseId: variant, quantity: 1 }]);
  };

  return (
    <article className="flex flex-col bg-background border-2 border-forest/15 hover:border-forest/40 transition-colors">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <img src={x.photo} alt={x.alt} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-2xl text-forest-deep leading-tight">{d.name}</h3>
          <span className="font-serif text-2xl text-forest-deep leading-tight">${d.price}</span>
        </div>
        <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-forest/60">16 oz, bottle included</p>
        <p className="mt-3 font-sans text-sm text-forest">{d.tagline}</p>

        <p className="mt-4 font-sans text-xs uppercase tracking-[0.15em] text-forest/60">Function</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {x.madeWith.map((m) => (
            <Link
              key={m.handle}
              to={`/product/${m.handle}`}
              title={`Shop ${m.name}`}
              className="flex items-center gap-2 border border-forest/15 bg-cream/60 pr-3 hover:border-forest/40 transition-colors"
            >
              <img src={`${m.img}?width=120`} alt={`${m.name} bottle`} loading="lazy" className="h-12 w-12 object-contain bg-white" />
              <span className="font-sans text-xs font-semibold text-forest-deep">{m.name}</span>
            </Link>
          ))}
        </div>

        <details className="mt-4 group">
          <summary className="cursor-pointer list-none font-sans text-xs font-semibold uppercase tracking-[0.15em] text-terracotta flex items-center gap-2">
            <Leaf className="h-3.5 w-3.5" />
            Before you sip
            <span className="ml-auto text-forest/50 group-open:rotate-45 transition-transform text-base leading-none">+</span>
          </summary>
          <p className="mt-2 font-sans text-xs leading-relaxed text-forest/80">Made with functional botanicals. Skip it if {x.skip}</p>
        </details>

        {anyOpen && (
          <div className="mt-auto pt-5">
            <Button
              onClick={pickup ? order : onNeedPickup}
              disabled={isLoading || (!!pickup && !variant)}
              className="w-full h-auto whitespace-normal bg-forest hover:bg-forest-deep text-cream font-sans text-xs font-bold uppercase tracking-widest py-4"
            >
              {!pickup ? "Choose your pickup" : variant ? `Order for ${pickup.shop}` : "Opening soon"}
              <ArrowRight className="ml-2 h-4 w-4 shrink-0" />
            </Button>
          </div>
        )}
      </div>
    </article>
  );
};

const BatchedVibations = () => {
  const { cartItems, openCart } = useCart();
  const [choice, setChoice] = useState<PickupId | null>(null);
  const [now, setNow] = useState(batchedNow);
  const pickupRef = useRef<HTMLElement>(null);

  // Re-check the clock so an open page closes each shop on time.
  useEffect(() => {
    const t = setInterval(() => setNow(batchedNow()), 15_000);
    return () => clearInterval(t);
  }, []);

  const open = PICKUPS.filter((p) => isPickupOpen(p, now));
  const anyOpen = open.length > 0;
  const upcoming = PICKUPS.filter((p) => now < new Date(p.end).getTime());

  // One pickup per order: once a bottle is in the cart, its shop and day are locked in.
  const inCart = cartItems.map((l) => pickupOfVariant(l.merchandise.id)).find((id): id is PickupId => id !== null) ?? null;
  const cartPickup = PICKUPS.find((p) => p.id === inCart) ?? null;
  const selected = open.find((p) => p.id === (inCart ?? choice)) ?? null;
  const cartClosed = cartPickup !== null && !open.includes(cartPickup);

  const goToPickup = () => {
    setNow(batchedNow());
    pickupRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background brand-type">
      <SEO title={BATCHED.title} description={BATCHED.description} path={BATCHED.path} />
      <Header />

      <main id="main">
        <section className="relative overflow-hidden bg-forest-deep text-cream">
          <div
            className="absolute inset-0 opacity-[0.07] pointer-events-none"
            style={{ backgroundImage: `url(${textureGreen})`, backgroundSize: "cover", backgroundPosition: "center" }}
          />
          <div className="grain absolute inset-0 pointer-events-none" />
          <img src={stampGold} alt="" aria-hidden="true" className="absolute -right-24 -bottom-24 w-[22rem] md:w-[30rem] opacity-[0.07] pointer-events-none" />
          <div className="relative z-10 mx-auto max-w-6xl px-6 pt-36 pb-14 md:pt-44 md:pb-20">
            <p className="font-sans text-xs font-bold uppercase tracking-[0.3em] text-gold">Batched Vibations</p>
            <h1 className="mt-4 font-serif text-5xl md:text-7xl leading-[1.02]">
              Christmas,
              <br />
              <span className="font-script text-gold text-6xl md:text-8xl leading-none">bottled.</span>
            </h1>
            <p className="mt-6 max-w-xl font-sans text-base md:text-lg text-cream/80 leading-relaxed">
              {upcoming.length === 0
                ? "That's a wrap on our Christmas batch. Thanks for drinking differently with us."
                : "Six zero-proof Vibations, made fresh and bottled in 16 oz. Grab one and bring it to Christmas."}
            </p>
            {upcoming.length > 0 && (
              <p className="mt-4 max-w-xl font-sans text-base md:text-lg font-semibold text-cream">
                {anyOpen ? "Order ahead, or just stop by." : "No order needed. Just stop by."}
              </p>
            )}
            {anyOpen && (
              <Button
                size="lg"
                onClick={goToPickup}
                className="mt-8 bg-gold text-forest-deep hover:bg-gold/90 font-sans text-sm font-bold uppercase tracking-widest px-8 py-6"
              >
                Order ahead
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
          </div>
        </section>

        {upcoming.length > 0 && (
          <section ref={pickupRef} className="scroll-mt-24 bg-gold-warm text-forest-deep py-12 md:py-14 px-6">
            <div className="mx-auto max-w-6xl">
              <h2 className="font-serif text-3xl md:text-4xl">{anyOpen ? "Choose your pickup" : "Where to find them"}</h2>
              <div role={anyOpen ? "radiogroup" : undefined} aria-label={anyOpen ? "Pickup shop and day" : undefined} className="mt-6 grid gap-4 md:grid-cols-2">
                {upcoming.map((p) => {
                  const canOrder = open.includes(p);
                  const isSel = selected?.id === p.id;
                  const body = (
                    <>
                      <span className="flex items-start justify-between gap-3">
                        <span className="font-serif text-2xl leading-tight">{p.shop}</span>
                        {canOrder && (
                          <span className={`mt-1 h-6 w-6 shrink-0 rounded-full border-2 flex items-center justify-center ${isSel ? "border-gold bg-gold text-forest-deep" : "border-forest/40"}`}>
                            {isSel && <Check className="h-4 w-4" strokeWidth={3} />}
                          </span>
                        )}
                      </span>
                      <span className="mt-1 block font-sans text-base font-semibold">{p.day}</span>
                      <span className="block font-sans text-base">{p.hours}</span>
                      <span className={`mt-1 flex items-center gap-1.5 font-sans text-sm ${isSel ? "text-cream/80" : "text-forest"}`}>
                        <MapPin className="h-4 w-4" /> {p.street}
                      </span>
                      <span className={`mt-3 block font-sans text-sm font-semibold ${isSel ? "text-gold" : "text-forest-deep"}`}>
                        {canOrder ? `Order online by ${cutoffLabel(p)}` : p.cutoff ? "Online orders are closed. Just stop by." : "Just stop by."}
                      </span>
                    </>
                  );
                  const box = "w-full text-left border-2 p-5 md:p-6 transition-colors";
                  return canOrder ? (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={isSel}
                      disabled={inCart !== null && inCart !== p.id}
                      onClick={() => setChoice(p.id)}
                      className={`${box} ${isSel ? "border-forest-deep bg-forest-deep text-cream" : "border-forest/30 bg-cream hover:border-forest-deep"} disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      {body}
                    </button>
                  ) : (
                    <div key={p.id} className={`${box} border-forest/30 bg-cream`}>{body}</div>
                  );
                })}
              </div>
              {cartPickup && (
                <p role="status" className="mt-4 font-sans text-sm font-semibold">
                  {cartClosed
                    ? `Online orders for ${cartPickup.shop} have closed. Please take those bottles out of your cart. You can still stop by for them, or choose another pickup.`
                    : `Your cart is set for ${cartPickup.shop}, ${cartPickup.dayShort}. One pickup per order, so check out first or empty those bottles to switch.`}{" "}
                  <button type="button" onClick={openCart} className="underline underline-offset-4">
                    Open cart
                  </button>
                </p>
              )}
            </div>
          </section>
        )}

        <section className="bg-cream py-16 md:py-20 px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-serif text-4xl md:text-5xl text-forest-deep">
              The <span className="font-script text-terracotta">menu</span>
            </h2>
            <p className="mt-3 font-sans text-muted-foreground">Every bottle is 100% alcohol-free.</p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {DRINKS.map((d) => (
                <DrinkCard key={d.slug} d={d} pickup={cartClosed ? null : selected} anyOpen={anyOpen} onNeedPickup={goToPickup} />
              ))}
            </div>
          </div>
        </section>

        {upcoming.length > 0 && (
          <section className="bg-background py-16 px-6">
            <div className="mx-auto max-w-6xl grid gap-6 md:grid-cols-3">
              {[
                { icon: Store, title: "Or just stop by", body: "No order needed. Come see us at either shop on its pickup day." },
                { icon: Snowflake, title: "Keep it cold", body: "These are made fresh, so keep them in the fridge until it's time to pour." },
                { icon: GlassWater, title: "Pour over ice", body: "Each 16 oz bottle makes about four 4 oz pours." },
              ].map((s) => (
                <div key={s.title} className="border-2 border-forest/15 p-6 bg-cream/40">
                  <s.icon className="h-7 w-7 text-terracotta" />
                  <h3 className="mt-3 font-serif text-xl text-forest-deep">{s.title}</h3>
                  <p className="mt-1 font-sans text-sm text-muted-foreground leading-relaxed">{s.body}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default BatchedVibations;
