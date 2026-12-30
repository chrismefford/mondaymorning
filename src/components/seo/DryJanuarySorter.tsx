import { ReactNode, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

// "What do you need NA for?" on /dry-january-san-diego. One tap, three answers.
// All three answers stay in the HTML (the other two are only hidden), so search engines read them all.
// The "alongside" picks must never include kava, CBD or hemp: those don't mix with alcohol.
type Pick = { when: string; name: string; to: string; why: string };
type Need = { id: string; label: string; short: string; heading: string; intro: string; picks: Pick[]; notes: ReactNode[] };

const KAVA_NOTE =
  "Kava: don't mix it with alcohol, and skip it if you're pregnant, nursing or have liver trouble. Ask your doctor first if you take medication, and see how it feels before you drive.";

const NEEDS: Need[] = [
  {
    id: "break",
    label: "A break",
    short: "No alcohol this month",
    heading: "You're taking the month off",
    intro: "Cover the moments you usually pour a drink, before you get to them. One for each is plenty to start.",
    picks: [
      { when: "Friday night", name: "Pure Project Grounded IPA", to: "/product/pure-project-grounded-ipa", why: "Citrusy and brewed in San Diego." },
      { when: "Dinner", name: "Oceano Zero Pinot Noir", to: "/product/oceano-zero-pinot-noir", why: "A red to open with food." },
      { when: "A toast", name: "Bolle Blanc de Blancs", to: "/product/bolle-blanc-de-blancs", why: "Dry bubbles for birthdays." },
      { when: "Winding down", name: "Kava Haven", to: "/product/kava-haven-kava-infused-spirit", why: "Our kava spirit, lemon and ginger." },
    ],
    notes: [
      "If you drink heavily most days, talk to a doctor before you stop all at once. Quitting suddenly can be dangerous.",
      KAVA_NOTE,
    ],
  },
  {
    id: "alongside",
    label: "Alongside",
    short: "Still drinking, just less",
    heading: "You're cutting down, not out",
    intro: "Make every other round an NA one. It works best when the NA drink is as good as the one before it.",
    picks: [
      { when: "Between beers", name: "Capacity Mexican Lager", to: "/product/capacity-mexican-lager", why: "Crisp and light. Add lime." },
      { when: "IPA drinkers", name: "Beaglepuss Inverse IPA", to: "/product/beaglepuss-inverse-ipa", why: "Piney, West Coast bitter." },
      { when: "Wine nights", name: "Oceano Zero Chardonnay", to: "/product/oceano-zero-chardonnay", why: "Dry, with a long citrus finish." },
      { when: "Cocktail hour", name: "Amethyst Grapefruit Basil", to: "/product/amethyst-na-spirits-grapefruit-basil", why: "Soda water, squeeze of lime." },
    ],
    notes: [
      "Save kava, CBD and hemp drinks for a night with no alcohol. They don't mix.",
      "An NA round doesn't cancel out the one before it, so still plan your ride home.",
    ],
  },
  {
    id: "instead",
    label: "Instead",
    short: "NA is just what I drink",
    heading: "You're swapping it for good",
    intro: "You're past counting days. Build a shelf you look forward to, one bottle at a time.",
    picks: [
      { when: "House cocktail", name: "Amethyst Grapefruit Basil", to: "/product/amethyst-na-spirits-grapefruit-basil", why: "Good with soda, better in a real recipe." },
      { when: "Nightcap", name: "Sobour Bourbonesque", to: "/product/sobour-bournbonesque-whiskey", why: "Big and bold over one large ice cube." },
      { when: "House white", name: "Oceano Zero Chardonnay", to: "/product/oceano-zero-chardonnay", why: "Aged 18 months in French oak." },
      { when: "In the cooler", name: "Kava Coco Pacific Citrus", to: "/product/kava-coco", why: "Sparkling coconut water, citrus and kava." },
    ],
    notes: [
      <>
        Next step: set up a <Link to="/zero-proof-home-bar">zero-proof home bar</Link>.
      </>,
      KAVA_NOTE,
    ],
  },
];

const DryJanuarySorter = () => {
  const [chosen, setChosen] = useState("break");
  const { hash } = useLocation();

  // The Dry January guide links straight here; pages otherwise open at the top.
  useEffect(() => {
    if (hash !== "#what-do-you-need") return;
    const t = setTimeout(() => {
      const el = document.getElementById("what-do-you-need");
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 110 });
    }, 150);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <div>
      <p>There's no wrong answer, and you can change it any time. Pick the one that sounds like you.</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6" role="group" aria-label="What do you need NA for?">
        {NEEDS.map((n) => {
          const on = n.id === chosen;
          return (
            <button
              key={n.id}
              type="button"
              aria-pressed={on}
              aria-controls={`need-${n.id}`}
              onClick={() => setChosen(n.id)}
              className={`min-h-[44px] rounded-xl border-2 px-4 py-3 text-left transition-colors ${
                on ? "border-forest bg-forest text-cream" : "border-forest/25 bg-transparent text-forest hover:border-forest"
              }`}
            >
              <span className="block font-serif text-xl leading-tight">{n.label}</span>{" "}
              <span className={`block mt-1 font-sans text-sm ${on ? "text-cream/90" : "text-forest/80"}`}>{n.short}</span>
            </button>
          );
        })}
      </div>

      {NEEDS.map((n) => (
        <div key={n.id} id={`need-${n.id}`} className={n.id === chosen ? "rounded-2xl border-2 border-forest/25 p-5 md:p-7" : "hidden"}>
          <h3 className="!mt-0">{n.heading}</h3>
          <p className="text-pretty">{n.intro}</p>
          <ul className="!list-none !pl-0 !my-0 divide-y divide-forest/15 border-y border-forest/15">
            {n.picks.map((p) => (
              <li key={p.to} className="!my-0 !pl-0 py-3 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4">
                <span className="block text-sm font-semibold text-forest/75 sm:pt-1">{p.when}</span>{" "}
                <span className="block">
                  <Link to={p.to} className="font-semibold">
                    {p.name}
                  </Link>
                  <span className="block text-base text-forest/85 text-pretty">{p.why}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-2 text-sm leading-relaxed text-forest/80">
            {n.notes.map((note, i) => (
              <div key={i} className="text-pretty">
                {note}
              </div>
            ))}
          </div>
        </div>
      ))}

      <p className="mt-6 text-pretty">
        Still not sure? Tell us which one you are at either <Link to="/locations">tasting bar</Link> and we'll walk you to
        the right shelf.
      </p>
    </div>
  );
};

export default DryJanuarySorter;
