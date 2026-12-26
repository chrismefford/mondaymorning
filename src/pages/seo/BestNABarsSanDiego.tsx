import { Link } from "react-router-dom";
import AuthorityPage from "@/components/seo/AuthorityPage";
import { SITE_URL } from "@/lib/seo";

const BestNABarsSanDiego = () => (
  <AuthorityPage
    title="Best Non-Alcoholic Bars in San Diego | Monday Morning"
    description="Looking for a non-alcoholic or sober bar in San Diego? Where to sit down for a zero-proof drink in Pacific Beach, Ocean Beach, North Park and beyond."
    path="/best-non-alcoholic-bars-san-diego"
    ogImage={`${SITE_URL}/og-best-na-bars-san-diego.jpg`}
    eyebrow="San Diego Local"
    h1="The best non-alcoholic bars in San Diego"
    subhead="San Diego has quietly become one of the country's strongest cities for zero-proof drinking. Here are the bottle shops, tasting rooms, and bar programs worth visiting."
    tldr="San Diego has emerged as a leader for non-alcoholic drinking thanks to a strong sober-curious culture and a critical mass of dedicated venues. The standouts: Monday Morning Bottle Shop (two locations, 500+ NA drinks, tasting bars), a few dedicated alcohol-free bars, and 20+ bars and restaurants that pour the NA brands we distribute. For visitors, hit Pacific Beach for the bottle shop scene and North Park for the bar program scene. For locals, build your home bar at Monday Morning and use our hospitality partners for nights out."
    heroImage={`${SITE_URL}/og-best-na-bars-san-diego.jpg`}
    ctaPrimary={{ label: "Visit our tasting rooms", href: "/locations" }}
    ctaSecondary={{ label: "Read the SD pillar guide", href: "/non-alcoholic-drinks-san-diego" }}
    breadcrumbs={[
      { name: "Home", url: SITE_URL },
      { name: "San Diego NA Drinks", url: `${SITE_URL}/non-alcoholic-drinks-san-diego` },
      { name: "Best NA Bars San Diego", url: `${SITE_URL}/best-non-alcoholic-bars-san-diego` },
    ]}
    sections={[
      {
        heading: "The quick list",
        body: (
          <>
            <ul>
              <li>
                <strong><Link to="/locations/pacific-beach">Monday Morning, Pacific Beach</Link></strong>, 1854 Garnet Ave. Alcohol-free tasting bar, a lounge that seats 25, kava slushies, live music and mixology classes. Best for a night out.
              </li>
              <li>
                <strong><Link to="/locations/ocean-beach">Monday Morning, Ocean Beach</Link></strong>, 4967 Newport Ave. Alcohol-free tasting bar and bottle shop one block from the sand. Best before or after the beach.
              </li>
              <li>
                <strong><Link to="/stockists">Bars and restaurants that pour our NA brands</Link></strong>. More than 20 spots around the county. Best when half the table is drinking and half isn't.
              </li>
            </ul>
            <p>
              Hours change around holidays, so check the shop page before you head over. The <Link to="/events">events page</Link> has the next tasting, class or live set.
            </p>
          </>
        ),
      },
      {
        heading: "Why San Diego is a leader for non-alcoholic drinking",
        body: (
          <>
            <p>
              The city stacks three things very few US metros have together: a strong outdoor and wellness culture, a craft beverage scene with brewery DNA in its bones, and a critical mass of dedicated NA venues that have been operating for several years now. The result is a city where ordering a non-alcoholic cocktail at a serious bar does not mean a Shirley Temple.
            </p>
            <p>
              The neighborhoods that lead are Pacific Beach, Ocean Beach, North Park, and Little Italy. Each has its own flavor.
            </p>
          </>
        ),
      },
      {
        heading: "Monday Morning Bottle Shop, Pacific Beach and Ocean Beach",
        body: (
          <>
            <p>
              Disclosure: this is us. Monday Morning opened as San Diego's first dedicated non-alcoholic bottle shop and has led the city's kava scene from the start. Today we run two dedicated NA bottle shops and distribute Kava Haven and other non-alcoholic brands to more than 20 bars and restaurants across San Diego County.
            </p>
            <p>
              <strong>Pacific Beach:</strong> 1854 Garnet Ave. Two minutes from the boardwalk. 500+ non-alcoholic drinks across beer, wine, spirits, and functional. At the tasting bar we pour tastes of NA spirits and functional drinks to help you find your thing. Beer comes by the single can, so you can try one before you commit to a pack, and wine has regular flight nights. Open Tue to Sat 11am to 8pm, Sun 11am to 6pm. Closed Monday (open by appointment for industry).
            </p>
            <p>
              <strong>Ocean Beach:</strong> 4967 Newport Ave. Same selection, same tasting program, with a slightly more local crowd and easier parking. Open Wed 3pm to 8pm, Thu to Sun 12pm to 6pm. Closed Monday and Tuesday.
            </p>
            <p>
              See both <Link to="/locations">store locations</Link> for details and hours.
            </p>
          </>
        ),
      },
      {
        heading: "Other dedicated NA spots",
        body: (
          <>
            <p>
              San Diego has a few other places built around zero-proof drinking, including Polished Pigeon and Good News Bar. Both pour non-alcoholic brands we distribute.
            </p>
          </>
        ),
      },
      {
        heading: "Restaurants with strong NA programs",
        body: (
          <>
            <p>
              Several San Diego restaurants now run NA cocktail programs at the same level as their alcoholic ones. The pattern: ask the bartender, not the server. NA programs are often word of mouth even when the restaurant has them. If you are at a thoughtful restaurant in North Park, Little Italy, or Liberty Station, ask "do you have a non-alcoholic cocktail menu" and you will often be surprised.
            </p>
            <p>
              The chef driven spots tend to lead. Tequila and agave forward kitchens are also early adopters because of Almave specifically.
            </p>
          </>
        ),
      },
      {
        heading: "How to plan an NA drinking night in San Diego",
        body: (
          <>
            <h3>Pre game at home</h3>
            <p>
              Build a basic <Link to="/zero-proof-home-bar">zero-proof home bar</Link>. Make a paloma or a Sentia spritz. Sets the tone before going out.
            </p>
            <h3>Stop at Monday Morning for a tasting</h3>
            <p>
              Drop into Pacific Beach or Ocean Beach. Taste a few NA spirits or functional drinks, grab a couple of single cans of beer to try, and take home whatever you fall in love with.
            </p>
            <h3>Dinner at a restaurant with an NA program</h3>
            <p>
              Ask for the NA cocktail menu, not just a mocktail. The vocabulary signals you to a real bartender that you want a serious drink.
            </p>
            <h3>Night cap at one of our hospitality partners</h3>
            <p>
              More than 20 San Diego bars and restaurants pour the non-alcoholic brands we distribute. <Link to="/stockists">See our hospitality partners</Link> and find an alcohol-free night cap near you.
            </p>
          </>
        ),
      },
      {
        heading: "What to look for in a good NA bar",
        body: (
          <>
            <p>
              The signs that a bar takes NA seriously:
            </p>
            <ul>
              <li>NA cocktails listed on the printed menu, not just available on request.</li>
              <li>Real NA spirits on the back bar (Almave, Sentia, Glen Dochus, Abstinence, Ceybon).</li>
              <li>Fresh citrus and proper ice. NA drinks live or die on technique.</li>
              <li>NA beer in cans or bottles, not just one tap of legacy supermarket NA.</li>
              <li>Pricing comparable to alcoholic drinks. If NA cocktails cost $4 less, the bar does not respect them.</li>
            </ul>
          </>
        ),
      },
    ]}
    faqs={[
      { question: "What is the best non-alcoholic bottle shop in San Diego?", answer: "Monday Morning Bottle Shop. Two locations (Pacific Beach and Ocean Beach), 500+ non-alcoholic drinks, tasting rooms at both stores, and the largest curated selection in the city. Open Tuesday through Sunday; hours vary by location, so check the Locations page." },
      { question: "Where can I order non-alcoholic cocktails in San Diego?", answer: "At Monday Morning's hospitality partners: more than 20 San Diego bars and restaurants that pour the NA brands we distribute (see the Stockists page). Elsewhere, ask for the NA cocktail menu specifically, not just a mocktail." },
      { question: "Is there a sober bar in San Diego?", answer: "Yes. Monday Morning's tasting bars at 1854 Garnet Ave in Pacific Beach and 4967 Newport Ave in Ocean Beach serve only non-alcoholic drinks. Pacific Beach has a lounge that seats 25, plus live music and classes." },
      { question: "Where can I drink kava in San Diego?", answer: "Monday Morning pours Kava Haven, our own kava-infused spirit, at both shops, including kava slushies. We also carry canned and bottled kava to take home." },
      { question: "Are there fully alcohol-free bars in San Diego?", answer: "Yes. San Diego has a few dedicated alcohol-free bars, and Monday Morning's tasting bars in Pacific Beach and Ocean Beach are fully alcohol-free too. Several other concepts are launching." },
      { question: "Can I taste non-alcoholic drinks before buying?", answer: "Yes at Monday Morning, in Pacific Beach and Ocean Beach. Staff pour tastes of NA spirits and functional drinks to help you choose. Beer is sold by the single can so you can try one before buying a pack, and wine has regular flight nights." },
      { question: "Is San Diego a good city for sober-curious travel?", answer: "Excellent. The combination of dedicated bottle shops, alcohol-free bars, restaurant NA programs, and the broader wellness and outdoor culture makes it one of the best US cities for a sober-curious trip." },
      { question: "What neighborhoods have the best NA scene?", answer: "Pacific Beach for the bottle shop scene, North Park for the cocktail bar programs, Ocean Beach for the local feel, and Little Italy for restaurant NA menus. Most visitors hit Pacific Beach and North Park on the same trip." },
      { question: "Do San Diego bars carry Almave?", answer: "Increasingly yes. The bars with serious NA programs almost always carry Almave Blanco or Ámbar. It is the easiest sign that a bar takes the category seriously." },
    ]}
    relatedLinks={[
      { label: "San Diego NA drinks", href: "/non-alcoholic-drinks-san-diego", description: "The full local guide." },
      { label: "Monday Morning locations", href: "/locations", description: "Pacific Beach and Ocean Beach details." },
      { label: "Dry January in San Diego", href: "/dry-january-san-diego", description: "A 31-day plan with local stops." },
      { label: "Kava in San Diego", href: "/blog/where-to-get-kava-in-san-diego", description: "What kava is and where to try it." },
      { label: "Non-alcoholic breweries in San Diego", href: "/non-alcoholic-breweries-san-diego", description: "Where to find local NA beer." },
      { label: "Hospitality partners", href: "/stockists", description: "Bars and restaurants that pour our NA brands." },
      { label: "Pillar: Non-alcoholic drinks", href: "/non-alcoholic-drinks", description: "The complete category." },
      { label: "Zero-proof home bar", href: "/zero-proof-home-bar", description: "Build the bar at home." },
    ]}
  />
);

export default BestNABarsSanDiego;
