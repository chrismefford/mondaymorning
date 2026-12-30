import { Link } from "react-router-dom";
import AuthorityPage from "@/components/seo/AuthorityPage";
import DryJanuarySorter from "@/components/seo/DryJanuarySorter";
import { SITE_URL } from "@/lib/seo";

// Local Dry January money page (target: "dry january san diego"). The national
// how-to lives at /dry-january-guide and links here. Every product below was in
// stock on 2026-12-29; swap any that sell through. No January events or deals are
// promised here: those go on /events when they're set.
// The 19% stat is from Dry Atlas's free article (published 2026-11-05), YouGov Oct 14-15 2026, n=1,149.
const DryJanuarySanDiego = () => (
  <AuthorityPage
    title="Dry January in San Diego (2027): A 31-Day Plan | Monday Morning"
    description="Doing Dry January in San Diego? A 31-day plan, the NA drinks to stock, and where to sit down for a non-alcoholic drink in Pacific Beach and Ocean Beach."
    path="/dry-january-san-diego"
    ogImage={`${SITE_URL}/images/pacific-beach-location.jpg`}
    eyebrow="Dry January 2027 ✦ San Diego"
    h1="Dry January in San Diego, the 31-day plan"
    subhead="January 1 to 31, 2027. Thirty-one days off alcohol in the easiest city in America to do it. Here is how to stock up, where to drink, and how to actually finish the month."
    tldr="Dry January 2027 runs Friday, January 1 through Sunday, January 31. In San Diego, the easiest way to do it is to stock your fridge with non-alcoholic beer, wine and spirits before New Year's, then swap your usual rituals instead of skipping them. Monday Morning has two non-alcoholic bottle shops with tasting bars, in Pacific Beach (1854 Garnet Ave, with a lounge that seats 25) and Ocean Beach (4967 Newport Ave), where you can try before you commit: tastes of NA spirits and functional drinks, beer by the single can, and wine flight nights."
    heroImage={`${SITE_URL}/images/pacific-beach-location.jpg`}
    ctaPrimary={{ label: "Find a tasting bar", href: "/locations" }}
    ctaSecondary={{ label: "Shop NA drinks", href: "/shop" }}
    breadcrumbs={[
      { name: "Home", url: SITE_URL },
      { name: "Dry January Guide", url: `${SITE_URL}/dry-january-guide` },
      { name: "Dry January in San Diego", url: `${SITE_URL}/dry-january-san-diego` },
    ]}
    sections={[
      {
        heading: "What do you need NA for?",
        id: "what-do-you-need",
        body: <DryJanuarySorter />,
      },
      {
        heading: "Why San Diego is the easiest place to do Dry January",
        body: (
          <>
            <p>
              Most of the country does Dry January in the dark, in the cold, on the couch. You get to do it in the mid-60s with a
              sunset every night. That matters more than you think, because the hard part of Dry January is never the drink. It
              is the empty space where the drink used to be: the after-work beer, the Friday wine, the Sunday game.
            </p>
            <p>
              You will not be doing it alone. 19% of U.S. adults 21 and over plan a Dry January in 2027, and 41% of those
              planners expect to drink alcohol alternatives during the month, according to an October 2026 YouGov survey of
              1,149 adults for{" "}
              <a href="https://dryatlas.com/articles/dry-january-holiday-alcohol-alternatives/" target="_blank" rel="noopener noreferrer">
                Dry Atlas
              </a>
              .
            </p>
            <p>
              San Diego makes that space easy to fill. Mornings are the best part of the day here, and a clear head makes them
              better. The beach, the trails and the patios are all still there, you just bring a different can. And the
              non-alcoholic scene here has grown up fast. More bars and breweries pour an NA option now, and there are dedicated
              non-alcoholic bottle shops where you can try before you commit. ABC 10News just ran a feature on{" "}
              <Link to="/press">San Diego's growing nonalcoholic scene</Link>.
            </p>
            <p>
              The trick is to stop thinking about it as a month of giving something up. You are trading the hangover for better
              mornings, and the sad cranberry-and-soda for a craft NA IPA that actually tastes like beer.
            </p>
          </>
        ),
      },
      {
        heading: "Your 31-day Dry January plan",
        body: (
          <>
            <h3>Before January 1: stock the fridge</h3>
            <p>
              Do not start Dry January with an empty fridge. If your only choices on day four are alcohol or tap water, you know
              how that ends. Pick up a starter set now: one NA beer you would drink on a Friday, one for the beach, a bottle of
              NA wine for dinner, a zero-proof spirit for a real cocktail, and something calming for the nights you just want to
              unwind. Not sure what you like? That is what a <Link to="/locations">tasting bar</Link> is for.
            </p>
            <h3>Week 1 (Jan 1 to 7): replace the ritual, not just the drink</h3>
            <p>
              Keep the habit, change what is in the glass. Same chair, same time, same cold can, just NA. Sleep can be a little
              off for the first few nights if you were drinking most evenings. Drink water, get outside early, and do not judge
              the month by its first week.
            </p>
            <h3>Week 2 (Jan 8 to 14): find your San Diego routine</h3>
            <p>
              This is when most people notice their mornings first. Use them. Walk the boardwalk before work, or catch a sunset
              in OB with a kava slushie in hand. If you are in Ocean Beach on a Wednesday, the farmers market takes over Newport
              Ave and our <Link to="/locations/ocean-beach">OB shop</Link> is right in the middle of it.
            </p>
            <h3>Week 3 (Jan 15 to 21): pass the social test</h3>
            <p>
              Week three is where Dry January usually breaks: a birthday, a game day, a work happy hour. Plan for it. Bring a
              six-pack of NA beer to the party, ask the bartender what they pour without alcohol, or move the hang somewhere
              built for it. "I'm doing Dry January" is a full sentence. Somebody at the table will quietly wish they were too.
            </p>
            <h3>Week 4 (Jan 22 to 31): notice what changed</h3>
            <p>
              By now most people sleep deeper, wake up clearer and have more money in their pocket. Write down what you noticed.
              It makes the next decision easier.
            </p>
            <h3>February 1: decide what's next</h3>
            <p>
              You do not have to go back to the old way just because the month is over. Plenty of people keep NA as their
              default and drink on purpose, not on autopilot. That is what drinking differently means. Our{" "}
              <Link to="/sober-curious-guide">sober-curious guide</Link> is a good next read.
            </p>
          </>
        ),
      },
      {
        heading: "Stock the fridge: 8 swaps from our shelves",
        body: (
          <>
            <p>
              Every one of these is on our shelves right now. Grab a single beer, ask for a taste of the spirits, or try the wines at a flight night before you commit.
            </p>
            <ol>
              <li>
                <strong>Friday beer:</strong>{" "}
                <Link to="/product/pure-project-grounded-ipa">Pure Project Grounded IPA</Link>, brewed right here in San Diego,
                or <Link to="/product/beaglepuss-inverse-ipa">Beaglepuss Inverse IPA</Link> if you like it West Coast bitter.
              </li>
              <li>
                <strong>Beach beer:</strong> <Link to="/product/capacity-mexican-lager">Capacity Mexican Lager</Link>. Add lime.
                Nobody on the sand will know.
              </li>
              <li>
                <strong>Wine with dinner:</strong> <Link to="/product/oceano-zero-pinot-noir">Oceano Zero Pinot Noir</Link> or the{" "}
                <Link to="/product/oceano-zero-chardonnay">Chardonnay</Link>.
              </li>
              <li>
                <strong>The toast:</strong> <Link to="/product/bolle-blanc-de-blancs">Bolle Blanc de Blancs</Link>. Pop it like
                you mean it.
              </li>
              <li>
                <strong>After-work cocktail:</strong>{" "}
                <Link to="/product/amethyst-na-spirits-grapefruit-basil">Amethyst Grapefruit Basil</Link> with soda water and a
                squeeze of lime.
              </li>
              <li>
                <strong>Nightcap:</strong> <Link to="/product/sobour-bournbonesque-whiskey">Sobour Bourbonesque</Link> over one
                big ice cube.
              </li>
              <li>
                <strong>Wind-down:</strong> <Link to="/product/ceybon-af-chill-af">Ceybon AF Chill AF</Link>, or{" "}
                <Link to="/product/kava-haven-kava-infused-spirit">Kava Haven</Link>, our own kava-infused spirit.
              </li>
              <li>
                <strong>Grab-and-go:</strong> <Link to="/product/kava-coco">Kava Coco Pacific Citrus</Link>, a ready-to-drink kava
                for the cooler.
              </li>
            </ol>
            <p>
              Want more ideas? See the <Link to="/best-non-alcoholic-ipas">best NA IPAs</Link>,{" "}
              <Link to="/non-alcoholic-wine">NA wine</Link> and <Link to="/zero-proof-home-bar">zero-proof home bar</Link>{" "}
              guides. Order online for free in-store pickup at either shop.
            </p>
          </>
        ),
      },
      {
        heading: "Where to get a non-alcoholic drink in San Diego",
        body: (
          <>
            <p>
              Dry January is a lot easier when you have somewhere to go. Both Monday Morning shops are non-alcoholic bars as much
              as bottle shops: pull up a seat at the tasting bar, taste NA spirits and functional drinks, and order a Vibation, our house
              alcohol-free cocktail. Everything we pour and sell is non-alcoholic, so there is nothing to resist.
            </p>
            <h3>Pacific Beach: the lounge</h3>
            <p>
              <Link to="/locations/pacific-beach">1854 Garnet Ave</Link>, two minutes from the boardwalk. Our flagship has a
              tasting bar, Kava Haven slushies, a lounge that seats 25, live music, events and mixology classes, plus easy
              parking. It is the closest thing San Diego has to a sober bar with a bottle shop attached.
            </p>
            <h3>Ocean Beach: the beach shop</h3>
            <p>
              <Link to="/locations/ocean-beach">4967 Newport Ave</Link>, one block from the sand. Taste a few NA spirits,
              grab a sunset kava slushie, and take some cans down to the beach.
            </p>
            <p>
              Check each shop page for current hours, and watch <Link to="/events">our events page</Link> for January tastings
              and classes. For a wider list of zero-proof spots around town, see{" "}
              <Link to="/best-non-alcoholic-bars-san-diego">the best non-alcoholic bars in San Diego</Link>.
            </p>
          </>
        ),
      },
      {
        heading: "Track it so it sticks",
        body: (
          <>
            <p>
              People who tell others and keep score finish more often. Tell three friends. Then track your days in{" "}
              <a href="https://drink-differently.com" target="_blank" rel="noopener noreferrer">
                Drink Differently
              </a>
              , our app for anyone taking a break from alcohol. Set your start date, watch the streak grow, and let your people
              cheer you on.
            </p>
          </>
        ),
      },
    ]}
    faqs={[
      {
        question: "When is Dry January 2027?",
        answer:
          "Dry January 2027 starts Friday, January 1 and ends Sunday, January 31. Stock your fridge with non-alcoholic drinks before New Year's so day one is easy.",
      },
      {
        question: "How many people do Dry January?",
        answer:
          "19% of U.S. adults 21 and over plan a Dry January in 2027, and 41% of those planners expect to drink alcohol alternatives during the month, according to an October 2026 YouGov survey of 1,149 adults for Dry Atlas (dryatlas.com).",
      },
      {
        question: "Where can I buy non-alcoholic drinks in San Diego for Dry January?",
        answer:
          "Monday Morning is San Diego's dedicated non-alcoholic bottle shop, with 450+ NA beers, wines, spirits and functional drinks at two shops: Pacific Beach (1854 Garnet Ave) and Ocean Beach (4967 Newport Ave). You can also order online for free in-store pickup.",
      },
      {
        question: "Is there a non-alcoholic bar in San Diego?",
        answer:
          "Yes. Monday Morning's Pacific Beach shop has a tasting bar and a non-alcoholic lounge that seats 25, with house alcohol-free cocktails called Vibations, kava slushies, live music and events. The Ocean Beach shop has a tasting bar one block from the beach. Everything served is non-alcoholic.",
      },
      {
        question: "Can I try non-alcoholic drinks before I buy them?",
        answer:
          "Yes. Both Monday Morning shops have a tasting bar where staff pour tastes of NA spirits and functional drinks. Beer is sold by the single can so you can try one before a pack, and NA wine gets its own flight nights. It is the fastest way to find what you like for Dry January.",
      },
      {
        question: "Do I have to be sober to shop at a non-alcoholic bottle shop?",
        answer:
          "No. Plenty of our customers still drink sometimes. Some are doing Dry January, some are cutting back, some just like how the drinks taste. Everyone is welcome.",
      },
      {
        question: "Can I drink non-alcoholic beer during Dry January?",
        answer:
          "Most people doing Dry January do. NA beer is under 0.5% ABV, and many brands are 0.0%. Set the rules that fit your goals. If you are in recovery, pregnant or on medication, talk to your doctor and choose 0.0% options.",
      },
      {
        question: "What's the best non-alcoholic drink to start Dry January with?",
        answer:
          "A craft NA IPA or Mexican lager is the easiest first swap, because it fits the same moments as a regular beer. If you drink wine, start with an NA pinot noir or sparkling wine.",
      },
    ]}
    relatedLinks={[
      { label: "Dry January guide", href: "/dry-january-guide", description: "Week by week: what to expect and how to handle it." },
      { label: "Best non-alcoholic bars in San Diego", href: "/best-non-alcoholic-bars-san-diego", description: "Where to drink zero-proof around town." },
      { label: "Sober-curious guide", href: "/sober-curious-guide", description: "What comes after Dry January." },
      { label: "Non-alcoholic drinks in San Diego", href: "/non-alcoholic-drinks-san-diego", description: "The local guide to drinking differently." },
    ]}
  />
);

export default DryJanuarySanDiego;
